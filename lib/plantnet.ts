const PLANTNET_ENDPOINT = "https://my-api.plantnet.org/v2/identify/all";

export interface PlantNetCandidate {
  scientificName: string;
  commonNames: string[];
  family: string;
  genus: string;
  score: number;
}

interface PlantNetApiResponse {
  results: Array<{
    score: number;
    species: {
      scientificNameWithoutAuthor: string;
      commonNames: string[];
      family: { scientificNameWithoutAuthor: string };
      genus: { scientificNameWithoutAuthor: string };
    };
  }>;
}

export class PlantNetError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = "PlantNetError";
  }
}

export async function identifyPlant(
  imageBlob: Blob,
  imageFilename: string
): Promise<PlantNetCandidate[]> {
  const apiKey = process.env.PLANTNET_API_KEY;
  if (!apiKey) {
    throw new PlantNetError("Falta configurar PLANTNET_API_KEY en el servidor.");
  }

  const form = new FormData();
  form.append("images", imageBlob, imageFilename);
  form.append("organs", "auto");

  const url = `${PLANTNET_ENDPOINT}?api-key=${encodeURIComponent(apiKey)}`;
  const response = await fetch(url, {
    method: "POST",
    body: form,
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new PlantNetError(
      `PlantNet respondió con error (${response.status}): ${text.slice(0, 300)}`,
      response.status
    );
  }

  const data: PlantNetApiResponse = await response.json();

  return data.results.slice(0, 5).map((r) => ({
    scientificName: r.species.scientificNameWithoutAuthor,
    commonNames: r.species.commonNames ?? [],
    family: r.species.family?.scientificNameWithoutAuthor ?? "",
    genus: r.species.genus?.scientificNameWithoutAuthor ?? "",
    score: r.score,
  }));
}
