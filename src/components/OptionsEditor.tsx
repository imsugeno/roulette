"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";

interface OptionsEditorProps {
  initialOptions: string[];
}

export default function OptionsEditor({ initialOptions }: OptionsEditorProps) {
  const router = useRouter();
  const [text, setText] = useState<string>(
    initialOptions.length > 0 ? initialOptions.join("\n") : ""
  );

  const handleGenerate = useCallback(() => {
    // 改行区切りで選択肢をパース
    const validOptions = text
      .split("\n")
      .map((opt) => opt.trim())
      .filter((opt) => opt.length > 0);

    if (validOptions.length < 2) {
      alert("2つ以上の選択肢を入力してください");
      return;
    }

    // URLを生成してリダイレクト
    const params = new URLSearchParams();
    params.set("options", validOptions.join(","));
    router.push(`?${params.toString()}`);
  }, [text, router]);

  return (
    <div className="w-full max-w-md">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
        <h2 className="text-lg font-bold text-[#2d2a3e] mb-2 text-center">
          選択肢を入力
        </h2>
        <p className="text-xs text-[#5a5670] mb-4 text-center">
          1行に1つずつ入力してください
        </p>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={"ラーメン\nカレー\n寿司\nうどん"}
          rows={8}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#4ECDC4] focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]/20 text-[#2d2a3e] resize-none mb-4"
        />

        <button
          onClick={handleGenerate}
          className="w-full py-3 bg-gradient-to-r from-[#7866FF] to-[#4ECDC4] text-white font-bold rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
        >
          ルーレットを生成
        </button>

        <div className="mt-4 text-xs text-[#5a5670] space-y-1">
          <p>⭐ 生成後、ブラウザでブックマークすると、いつでも同じ選択肢でルーレットを回せます</p>
        </div>
      </div>
    </div>
  );
}
