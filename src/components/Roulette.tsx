"use client";

import { useState, useRef, useCallback } from "react";

// ビビッドで区別しやすい色のパレット
const COLORS = [
  "#FF6B6B", // コーラルレッド
  "#4ECDC4", // ティール
  "#FFE66D", // イエロー
  "#95E1D3", // ミントグリーン
  "#F38181", // サーモンピンク
  "#AA96DA", // ラベンダー
  "#FCBAD3", // ピンク
  "#A8D8EA", // スカイブルー
  "#FF9F43", // オレンジ
  "#6C5CE7", // パープル
  "#00B894", // エメラルド
  "#FD79A8", // ホットピンク
];

interface RouletteProps {
  options: string[];
}

export default function Roulette({ options }: RouletteProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);
  const wheelRef = useRef<SVGSVGElement>(null);

  const spinWheel = useCallback(() => {
    if (isSpinning || options.length === 0) return;

    setIsSpinning(true);
    setResult(null);

    // ランダムな回転数（5〜10回転 + ランダムな角度）
    const spins = 5 + Math.random() * 5;
    const randomAngle = Math.random() * 360;
    const totalRotation = rotation + spins * 360 + randomAngle;

    setRotation(totalRotation);

    // 回転終了後に結果を計算
    setTimeout(() => {
      // 最終的な角度から選択肢を決定（上部の矢印が指す位置）
      // ホイールは時計回りに回転するので、矢印が指す角度は -totalRotation
      // セグメントは -90度（12時）から始まるので、その分を考慮
      const segmentAngle = 360 / options.length;
      const normalizedRotation = ((totalRotation % 360) + 360) % 360;
      // 矢印は上部（0度=12時の位置）にあり、セグメント0は-90度から始まる
      // 回転後、矢印が指す角度は (360 - normalizedRotation) 度
      const pointerAngle = (360 - normalizedRotation + 360) % 360;
      const selectedIndex = Math.floor(pointerAngle / segmentAngle);
      const clampedIndex = selectedIndex % options.length;

      setResult(options[clampedIndex]);
      setIsSpinning(false);
    }, 4000);
  }, [isSpinning, options, rotation]);

  const segmentAngle = 360 / options.length;
  const radius = 150;
  const centerX = 200;
  const centerY = 200;

  // SVGのパスを生成
  const createSegmentPath = (index: number) => {
    const startAngle = (index * segmentAngle - 90) * (Math.PI / 180);
    const endAngle = ((index + 1) * segmentAngle - 90) * (Math.PI / 180);

    const x1 = centerX + radius * Math.cos(startAngle);
    const y1 = centerY + radius * Math.sin(startAngle);
    const x2 = centerX + radius * Math.cos(endAngle);
    const y2 = centerY + radius * Math.sin(endAngle);

    const largeArcFlag = segmentAngle > 180 ? 1 : 0;

    return `M ${centerX} ${centerY} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
  };

  // テキストの位置を計算
  const getTextPosition = (index: number) => {
    const angle = ((index + 0.5) * segmentAngle - 90) * (Math.PI / 180);
    const textRadius = radius * 0.65;
    return {
      x: centerX + textRadius * Math.cos(angle),
      y: centerY + textRadius * Math.sin(angle),
      rotation: (index + 0.5) * segmentAngle,
    };
  };

  if (options.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <p className="text-xl mb-4 text-[#2d2a3e]">選択肢がありません</p>
        <p className="text-[#5a5670] text-sm">
          URLに <code className="bg-white/80 px-2 py-1 rounded text-[#2d2a3e]">?options=A,B,C</code> のようにクエリパラメータを追加してください
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-8">
      {/* ルーレットホイール */}
      <div className="relative">
        {/* 矢印（上部） */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-10">
          <div
            className="w-0 h-0 border-l-[15px] border-r-[15px] border-t-[30px] border-l-transparent border-r-transparent border-t-[#2d2a3e] drop-shadow-lg"
          />
        </div>

        {/* ホイール */}
        <div className="glow rounded-full">
          <svg
            ref={wheelRef}
            width="400"
            height="400"
            viewBox="0 0 400 400"
            className="drop-shadow-2xl"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: isSpinning
                ? "transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)"
                : "none",
            }}
          >
            {/* 外枠 */}
            <circle
              cx={centerX}
              cy={centerY}
              r={radius + 8}
              fill="none"
              stroke="#2d2a3e"
              strokeWidth="4"
              opacity="0.2"
            />

            {/* セグメント */}
            {options.map((option, index) => {
              const textPos = getTextPosition(index);
              const color = COLORS[index % COLORS.length];

              return (
                <g key={index}>
                  <path
                    d={createSegmentPath(index)}
                    fill={color}
                    stroke="white"
                    strokeWidth="2"
                  />
                  <text
                    x={textPos.x}
                    y={textPos.y}
                    fill="#1a1a2e"
                    fontSize={Math.min(18, 200 / options.length)}
                    fontWeight="bold"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${textPos.rotation}, ${textPos.x}, ${textPos.y})`}
                    className="select-none pointer-events-none"
                  >
                    {option.length > 10 ? option.slice(0, 10) + "…" : option}
                  </text>
                </g>
              );
            })}

            {/* 中心の円 */}
            <circle
              cx={centerX}
              cy={centerY}
              r="25"
              fill="#2d2a3e"
              stroke="white"
              strokeWidth="3"
            />
          </svg>
        </div>
      </div>

      {/* スピンボタン */}
      <button
        onClick={spinWheel}
        disabled={isSpinning}
        className={`
          px-12 py-4 text-xl font-bold rounded-full
          transition-all duration-300 transform
          ${
            isSpinning
              ? "bg-gray-600 cursor-not-allowed opacity-50"
              : "bg-gradient-to-r from-[#FF6B6B] to-[#FF8E53] hover:scale-105 btn-glow cursor-pointer"
          }
        `}
      >
        {isSpinning ? "回転中..." : "スピン！"}
      </button>

      {/* 結果表示 */}
      {result && (
        <div className="mt-4 animate-bounce">
          {(() => {
            const resultIndex = options.indexOf(result);
            const resultColor = COLORS[resultIndex % COLORS.length];
            return (
              <div 
                className="bg-white border-2 rounded-2xl px-8 py-6 text-center shadow-lg"
                style={{ borderColor: resultColor }}
              >
                <p className="text-sm font-bold mb-2 text-[#2d2a3e]">結果</p>
                <p className="text-3xl font-bold text-[#2d2a3e]">{result}</p>
              </div>
            );
          })()}
        </div>
      )}

      {/* 選択肢リスト */}
      <div className="mt-8 w-full max-w-md">
        <p className="text-sm text-[#5a5670] mb-3 text-center">選択肢一覧</p>
        <div className="flex flex-wrap gap-2 justify-center">
          {options.map((option, index) => (
            <span
              key={index}
              className="px-3 py-1 rounded-full text-sm font-medium"
              style={{
                backgroundColor: COLORS[index % COLORS.length],
                color: "#1a1a2e",
              }}
            >
              {option}
            </span>
          ))}
        </div>
        <div className="mt-4 text-center">
          <a
            href={`/?edit=1&options=${encodeURIComponent(options.join(","))}`}
            className="text-sm text-[#7866FF] hover:underline"
          >
            選択肢を編集する
          </a>
        </div>
        <p className="mt-3 text-xs text-[#5a5670] text-center">
          ⭐ このページをブックマークすると、いつでも同じ選択肢でルーレットを回せます
        </p>
      </div>
    </div>
  );
}
