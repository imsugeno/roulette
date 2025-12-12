"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Roulette from "@/components/Roulette";

function RouletteContent() {
  const searchParams = useSearchParams();
  const optionsParam = searchParams.get("options");

  // カンマ区切りの選択肢をパース
  const options = optionsParam
    ? optionsParam
        .split(",")
        .map((opt) => opt.trim())
        .filter((opt) => opt.length > 0)
    : [];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(45deg, rgba(120, 102, 255, 1) 0%, rgba(78, 205, 196, 1) 100%)' }}>
          ルーレット
        </h1>
        <p className="text-[#5a5670] text-sm md:text-base">
          運命の選択をルーレットに任せよう
        </p>
      </div>

      <Roulette options={options} />

      <footer className="mt-12 text-center text-[#5a5670] text-xs">
        <p className="mb-2">使い方: URLに <code className="bg-white/80 px-2 py-0.5 rounded text-[#2d2a3e]">?options=選択肢1,選択肢2,選択肢3</code> を追加</p>
        <p>例: <code className="bg-white/80 px-2 py-0.5 rounded text-[#2d2a3e]">?options=ラーメン,カレー,寿司,うどん</code></p>
      </footer>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-xl">読み込み中...</div>
        </main>
      }
    >
      <RouletteContent />
    </Suspense>
  );
}
