import Anthropic from "@anthropic-ai/sdk";
import plantsData from "./data/plants.json";

export type PlantCategory = "medicinal" | "toxica" | "ambas" | "neutra";

export interface PlantInfo {
  scientificName: string;
  commonNames: string[];
  family: string;
  category: PlantCategory;
  description: string;
  medicinalUses: string[];
  toxicityWarning: string;
  sources: string[];
  isAiGenerated: boolean;
}

interface CuratedPlantEntry {
  scientificName: string;
  commonNames: string[];
  family: string;
  category: PlantCategory;
  description: string;
  medicinalUses: string[];
  toxicityWarning: string;
  sources: string[];
}

const curatedPlants = plantsData as CuratedPlantEntry[];

function normalize(name: string): string {
  return name.trim().toLowerCase();
}

function findCurated(scientificName: string): CuratedPlantEntry | undefined {
  const target = normalize(scientificName);
  return curatedPlants.find((p) => normalize(p.scientificName) === target);
}

const AI_DISCLAIMER =
  "Información generada automáticamente por IA, no verificada por un experto botánico. No la uses como base para consumir o manipular la planta.";

function buildAiPrompt(scientificName: string, commonNames: string[]): string {
  const names = commonNames.length ? ` (nombres comunes: ${commonNames.join(", ")})` : "";
  return `Eres un asistente botánico cauteloso. Te doy el nombre científico de una planta identificada por una app: "${scientificName}"${names}.

Responde ÚNICAMENTE con un objeto JSON válido, sin texto adicional, con esta forma exacta:
{
  "category": "medicinal" | "toxica" | "ambas" | "neutra",
  "description": "descripción breve de la planta (1-2 frases)",
  "medicinalUses": ["usos tradicionales conocidos, vacío si no hay evidencia"],
  "toxicityWarning": "advertencia de toxicidad conocida, o cadena vacía si no es tóxica conocida"
}

Reglas:
- Si tienes dudas sobre si es tóxica, sé conservador y márcala como "toxica" o "ambas".
- No inventes propiedades medicinales sin base conocida; usa medicinalUses vacío si no hay evidencia clara.
- category "neutra" solo si no hay indicios ni de uso medicinal ni de toxicidad conocidos.`;
}

async function fetchAiPlantInfo(
  scientificName: string,
  commonNames: string[]
): Promise<PlantInfo> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return {
      scientificName,
      commonNames,
      family: "",
      category: "neutra",
      description: "No se encontró información para esta especie en la base de datos local.",
      medicinalUses: [],
      toxicityWarning:
        "No se pudo consultar información adicional (falta configurar ANTHROPIC_API_KEY). Trata cualquier planta desconocida con precaución.",
      sources: [],
      isAiGenerated: false,
    };
  }

  const client = new Anthropic({ apiKey });
  const message = await client.messages.create({
    model: "claude-sonnet-5",
    max_tokens: 500,
    messages: [{ role: "user", content: buildAiPrompt(scientificName, commonNames) }],
  });

  const textBlock = message.content.find((b) => b.type === "text");
  const raw = textBlock && textBlock.type === "text" ? textBlock.text : "{}";

  let parsed: Partial<{
    category: PlantCategory;
    description: string;
    medicinalUses: string[];
    toxicityWarning: string;
  }> = {};
  try {
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    parsed = JSON.parse(jsonMatch ? jsonMatch[0] : raw);
  } catch {
    parsed = {
      category: "neutra",
      description: raw.slice(0, 300),
      medicinalUses: [],
      toxicityWarning: "",
    };
  }

  return {
    scientificName,
    commonNames,
    family: "",
    category: parsed.category ?? "neutra",
    description: parsed.description ?? "Sin descripción disponible.",
    medicinalUses: parsed.medicinalUses ?? [],
    toxicityWarning: parsed.toxicityWarning || "",
    sources: [],
    isAiGenerated: true,
  };
}

export async function getPlantInfo(
  scientificName: string,
  commonNames: string[] = []
): Promise<PlantInfo> {
  const curated = findCurated(scientificName);
  if (curated) {
    return {
      scientificName: curated.scientificName,
      commonNames: curated.commonNames.length ? curated.commonNames : commonNames,
      family: curated.family,
      category: curated.category,
      description: curated.description,
      medicinalUses: curated.medicinalUses,
      toxicityWarning: curated.toxicityWarning,
      sources: curated.sources,
      isAiGenerated: false,
    };
  }

  return fetchAiPlantInfo(scientificName, commonNames);
}

export { AI_DISCLAIMER };
