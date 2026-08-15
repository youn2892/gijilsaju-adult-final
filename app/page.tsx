"use client";

import { useState } from "react";
import { InputScreen } from "./components/InputScreen";
import { LoadingScreen } from "./components/LoadingScreen";
import { ResultScreen } from "./components/ResultScreen";
import { BirthInput, TemperamentResult } from "@/types/saju";
import { getTemperamentFromBirth } from "@/lib/saju-engine";

type Step = "input" | "loading" | "result";

const LOADING_DURATION_MS = 1600;

export default function Home() {
  const [step, setStep] = useState<Step>("input");
  const [result, setResult] = useState<TemperamentResult | null>(null);

  function handleSubmit(input: BirthInput) {
    setStep("loading");
    // 계산 자체는 즉시 끝나지만, 로딩 연출을 위해 짧게 대기 후 결과를 보여준다.
    setTimeout(() => {
      const temperamentResult = getTemperamentFromBirth(input);
      setResult(temperamentResult);
      setStep("result");
    }, LOADING_DURATION_MS);
  }

  function handleReset() {
    setResult(null);
    setStep("input");
  }

  return (
    <main>
      {step === "input" && <InputScreen onSubmit={handleSubmit} />}
      {step === "loading" && <LoadingScreen />}
      {step === "result" && result && <ResultScreen result={result} onReset={handleReset} />}
    </main>
  );
}
