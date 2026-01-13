"use client";

interface LogoProps {
  className?: string;
  showText?: boolean;
  isScrolled?: boolean;
}

export default function Logo({ className = "", showText = true, isScrolled = false }: LogoProps) {

  // SVG логотип на основе описания: коричневый геометрический символ
  // L-образная форма вверху справа, заполненный квадрат ниже, обведенный квадрат внизу слева
  const logoSvg = (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="flex-shrink-0"
    >
      {/* L-образная форма (верхняя правая часть) - обведенная */}
      <path
        d="M24 10 L34 10 L34 16 L28 16 L28 24 L24 24 Z"
        stroke="#8B4513"
        strokeWidth="2.5"
        fill="none"
        className="dark:stroke-[#CD853F]"
      />
      {/* Заполненный квадрат (средняя часть, ниже и слева от L) */}
      <rect
        x="14"
        y="20"
        width="10"
        height="10"
        fill="#8B4513"
        className="dark:fill-[#CD853F]"
      />
      {/* Обведенный квадрат (нижняя левая часть) */}
      <rect
        x="10"
        y="30"
        width="8"
        height="8"
        stroke="#8B4513"
        strokeWidth="2.5"
        fill="none"
        className="dark:stroke-[#CD853F]"
      />
    </svg>
  );

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Геометрический символ */}
      <div className="flex-shrink-0">
        {logoSvg}
      </div>
      
      {/* Текст "Revorgs" - темно-серый, как в описании */}
      {showText && (
        <span
          className={`text-2xl font-bold transition-colors ${
            isScrolled
              ? "text-gray-800 dark:text-gray-100"
              : "text-white"
          }`}
        >
          Revorgs
        </span>
      )}
    </div>
  );
}
