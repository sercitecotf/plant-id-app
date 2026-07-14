import type { PlantInfo } from "@/lib/plantInfo";
import type { PlantNetCandidate } from "@/lib/plantnet";

interface ResultCardProps {
  candidate: PlantNetCandidate;
  info: PlantInfo;
}

const CATEGORY_LABEL: Record<PlantInfo["category"], string> = {
  medicinal: "Propiedades medicinales conocidas",
  toxica: "Planta tóxica / peligrosa",
  ambas: "Tiene usos medicinales y también riesgos de toxicidad",
  neutra: "Sin propiedades medicinales ni tóxicas destacadas conocidas",
};

export default function ResultCard({ candidate, info }: ResultCardProps) {
  const isToxic = info.category === "toxica" || info.category === "ambas";
  const scorePercent = Math.round(candidate.score * 100);

  return (
    <div className="w-full max-w-sm rounded-lg border border-gray-300 p-4 flex flex-col gap-3">
      <div>
        <p className="text-xs text-gray-500">Coincidencia: {scorePercent}%</p>
        <h2 className="text-lg font-semibold italic">{info.scientificName}</h2>
        {info.commonNames.length > 0 && (
          <p className="text-sm text-gray-700">{info.commonNames.join(", ")}</p>
        )}
        {info.family && <p className="text-xs text-gray-500">Familia: {info.family}</p>}
      </div>

      {isToxic && (
        <div className="rounded-md bg-red-100 border border-red-400 text-red-900 px-3 py-2 text-sm font-medium">
          ⚠️ {CATEGORY_LABEL[info.category]}
          {info.toxicityWarning && <p className="mt-1 font-normal">{info.toxicityWarning}</p>}
        </div>
      )}

      <p className="text-sm">{info.description}</p>

      {info.medicinalUses.length > 0 && (
        <div>
          <p className="text-sm font-medium">Usos tradicionales:</p>
          <ul className="list-disc list-inside text-sm text-gray-700">
            {info.medicinalUses.map((use) => (
              <li key={use}>{use}</li>
            ))}
          </ul>
        </div>
      )}

      {!isToxic && info.toxicityWarning && (
        <p className="text-xs text-gray-600">Nota: {info.toxicityWarning}</p>
      )}

      {info.isAiGenerated && (
        <p className="text-xs text-blue-800 bg-blue-50 border border-blue-200 rounded-md px-2 py-1">
          Información generada por IA, no verificada por un experto botánico.
        </p>
      )}
    </div>
  );
}
