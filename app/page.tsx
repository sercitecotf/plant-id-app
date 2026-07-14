"use client";

import { useState } from "react";
import CameraCapture from "@/components/CameraCapture";
import ResultCard from "@/components/ResultCard";
import type { PlantInfo } from "@/lib/plantInfo";
import type { PlantNetCandidate } from "@/lib/plantnet";

type Stage = "idle" | "identifying" | "loading-info" | "done" | "error";

interface ResultEntry {
  candidate: PlantNetCandidate;
  info: PlantInfo;
}

export default function Home() {
  const [stage, setStage] = useState<Stage>("idle");
  const [results, setResults] = useState<ResultEntry[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function handleCapture(file: File) {
    setError(null);
    setResults([]);
    setStage("identifying");

    try {
      const formData = new FormData();
      formData.append("image", file);

      const identifyRes = await fetch("/api/identify", {
        method: "POST",
        body: formData,
      });
      const identifyData = await identifyRes.json();

      if (!identifyRes.ok) {
        setError(identifyData.error ?? "No se pudo identificar la planta.");
        setStage("error");
        return;
      }

      const candidates: PlantNetCandidate[] = identifyData.candidates;
      setStage("loading-info");

      const topCandidates = candidates.slice(0, 3);
      const entries: ResultEntry[] = [];
      for (const candidate of topCandidates) {
        const infoRes = await fetch("/api/plant-info", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            scientificName: candidate.scientificName,
            commonNames: candidate.commonNames,
          }),
        });
        const infoData = await infoRes.json();
        if (infoRes.ok) {
          entries.push({ candidate, info: infoData.info });
        }
      }

      if (entries.length === 0) {
        setError("Se identificó la planta pero no se pudo obtener información adicional.");
        setStage("error");
        return;
      }

      setResults(entries);
      setStage("done");
    } catch {
      setError("Error de red al comunicarse con el servidor.");
      setStage("error");
    }
  }

  return (
    <main className="flex-1 flex flex-col items-center gap-6 px-4 py-8">
      <h1 className="text-2xl font-bold text-center">Identifica tu Planta</h1>
      <p className="text-sm text-gray-600 text-center max-w-sm">
        Haz una foto a una planta y descubre qué es, y si tiene propiedades medicinales o es
        perjudicial.
      </p>

      <CameraCapture
        onCapture={handleCapture}
        disabled={stage === "identifying" || stage === "loading-info"}
      />

      {stage === "identifying" && <p className="text-sm text-gray-600">Identificando especie…</p>}
      {stage === "loading-info" && (
        <p className="text-sm text-gray-600">Buscando información de la planta…</p>
      )}

      {stage === "error" && error && (
        <div className="w-full max-w-sm rounded-md bg-red-100 border border-red-400 text-red-900 px-3 py-2 text-sm">
          {error}
        </div>
      )}

      {stage === "done" && results.length > 0 && (
        <div className="w-full flex flex-col items-center gap-4">
          <h2 className="text-sm font-medium text-gray-700">Resultados más probables</h2>
          {results.map((entry) => (
            <ResultCard
              key={entry.candidate.scientificName}
              candidate={entry.candidate}
              info={entry.info}
            />
          ))}
        </div>
      )}
    </main>
  );
}
