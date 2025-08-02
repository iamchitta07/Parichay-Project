import React, { useState } from "react";

const questions = [
  "Qs 1",
  "Qs 2",
  "Qs 3",
  "Qs 4",
  "Qs 5",
  "Qs 6",
  "Qs 7",
  "Qs 8",
  "Qs 9",
];

const colors = [
  "#92E2FB",
  "#FFD87C",
  "#9BBEFD",
  "#FFA9D0",
  "#62D6B0",
  "#B297F5",
  "#90E3FA",
  "#FDA5A4",
  "#C3B6FD",
];

const WHEEL_SIZE = 350;
const CENTER = WHEEL_SIZE / 2;
const RADIUS = CENTER - 10;

function getCoordinatesForAngle(angle, radius = RADIUS) {
  const rad = (angle - 90) * (Math.PI / 180);
  return {
    x: CENTER + radius * Math.cos(rad),
    y: CENTER + radius * Math.sin(rad),
  };
}

export default function Wheel() {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [score, setScore] = useState(0);

  const numSegments = questions.length;
  const anglePerSegment = 360 / numSegments;

  const spinWheel = () => {
    if (spinning) return;
    setSpinning(true);
    const randomSpin = Math.floor(Math.random() * 9);
    const extraSpins = 5 * 360;
    const finalRotation =
      extraSpins + (360 - randomSpin * anglePerSegment - anglePerSegment / 2);

    setRotation(finalRotation);

    setTimeout(() => {
      setSpinning(false);
      setScore(score + 1);
    }, 3000);
  };

  return (
    <div className="bg-yellow-100 rounded-3xl p-8 flex flex-col items-center w-[500px] mx-auto">
      <div className="bg-blue-300 text-white font-bold text-2xl rounded-xl px-8 py-2 mb-4 shadow-md">
        Score : {score}
      </div>
      <div
        className="relative"
        style={{ width: WHEEL_SIZE, height: WHEEL_SIZE }}
      >
        {/* Pointer */}
        <div className="absolute left-1/2 top-3 -translate-x-1/2 -translate-y-[30%] z-20">
          <svg width="48" height="32">
            <polygon points="0,0 40,0 24,32" fill="red" />
          </svg>
        </div>
        {/* Wheel */}
        <svg
          width={WHEEL_SIZE}
          height={WHEEL_SIZE}
          style={{
            transition: spinning
              ? "transform 3s cubic-bezier(.17,.67,.83,.67)"
              : "none",
            transform: `rotate(${rotation}deg)`,
          }}
        >
          {/* Outer circle */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="#fff"
            stroke="#000"
            strokeWidth={10}
          />
          {/* Segments */}
          {questions.map((q, i) => {
            const startAngle = i * anglePerSegment;
            const endAngle = (i + 1) * anglePerSegment;
            const largeArc = anglePerSegment > 180 ? 1 : 0;

            const start = getCoordinatesForAngle(startAngle);
            const end = getCoordinatesForAngle(endAngle);

            const pathData = [
              `M ${CENTER} ${CENTER}`,
              `L ${start.x} ${start.y}`,
              `A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${end.x} ${end.y}`,
              "Z",
            ].join(" ");

            // Text position
            const textAngle = startAngle + anglePerSegment / 2;
            const textPos = getCoordinatesForAngle(textAngle, RADIUS * 0.65);

            return (
              <g key={i}>
                <path
                  d={pathData}
                  fill={colors[i % colors.length]}
                  stroke="#000"
                  strokeWidth={2}
                />
                <text
                  x={textPos.x}
                  y={textPos.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={22}
                  fontFamily="Arial"
                  fill="#111"
                  transform={`rotate(${textAngle}, ${textPos.x}, ${textPos.y})`}
                >
                  {q}
                </text>
              </g>
            );
          })}
          {/* Center dot */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={8}
            fill="#ff0"
            stroke="#000"
            strokeWidth={2}
          />
        </svg>
      </div>
      <button
        onClick={spinWheel}
        disabled={spinning}
        className={`mt-8 bg-blue-200 text-gray-900 font-bold text-2xl rounded-2xl border-none px-12 py-3 shadow-md ${
          spinning ? "cursor-not-allowed opacity-60" : "cursor-pointer"
        }`}
      >
        Spin the wheel
      </button>
    </div>
  );
}
