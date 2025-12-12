"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Roulette from "@/components/Roulette";
import OptionsEditor from "@/components/OptionsEditor";

function RouletteContent() {
  const searchParams = useSearchParams();
  const optionsParam = searchParams.get("options");
  const editMode = searchParams.get("edit") === "1";

  // カンマ区切りの選択肢をパース
  const options = optionsParam
    ? optionsParam
        .split(",")
        .map((opt) => opt.trim())
        .filter((opt) => opt.length > 0)
    : [];

  // 編集モードまたは選択肢がない場合はエディターを表示
  const showEditor = editMode || options.length === 0;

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

      {showEditor ? (
        <OptionsEditor initialOptions={options} />
      ) : (
        <Roulette options={options} />
      )}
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
