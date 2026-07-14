import { NextRequest, NextResponse } from "next/server";
import { getPlantInfo } from "@/lib/plantInfo";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const scientificName: unknown = body?.scientificName;
  const commonNames: unknown = body?.commonNames;

  if (typeof scientificName !== "string" || !scientificName.trim()) {
    return NextResponse.json({ error: "Falta scientificName." }, { status: 400 });
  }

  try {
    const info = await getPlantInfo(
      scientificName,
      Array.isArray(commonNames) ? commonNames.filter((n) => typeof n === "string") : []
    );
    return NextResponse.json({ info });
  } catch {
    return NextResponse.json(
      { error: "Error inesperado al obtener información de la planta." },
      { status: 500 }
    );
  }
}
