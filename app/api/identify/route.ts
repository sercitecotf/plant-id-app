import { NextRequest, NextResponse } from "next/server";
import { identifyPlant, PlantNetError } from "@/lib/plantnet";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("image");

    if (!(file instanceof Blob)) {
      return NextResponse.json({ error: "No se recibió ninguna imagen." }, { status: 400 });
    }

    const candidates = await identifyPlant(file, "photo.jpg");
    if (candidates.length === 0) {
      return NextResponse.json(
        { error: "No se pudo identificar ninguna especie en la imagen." },
        { status: 422 }
      );
    }
    return NextResponse.json({ candidates });
  } catch (err) {
    if (err instanceof PlantNetError) {
      return NextResponse.json({ error: err.message }, { status: err.status ?? 502 });
    }
    return NextResponse.json({ error: "Error inesperado al identificar la planta." }, { status: 500 });
  }
}
