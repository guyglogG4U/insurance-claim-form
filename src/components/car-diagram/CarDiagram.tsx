"use client";

import { CAR_AREAS } from "@/lib/constants";
import { CAR_SVG_PATHS, CAR_LABEL_POSITIONS } from "./carPaths";

interface CarDiagramProps {
  selectedAreas: string[];
  onToggleArea: (areaId: string) => void;
  error?: string;
}

export default function CarDiagram({
  selectedAreas,
  onToggleArea,
  error,
}: CarDiagramProps) {
  const selectedCount = selectedAreas.length;

  return (
    <div className="flex flex-col items-center gap-5" id="field-damagedAreas">
      {/* Instruction */}
      <div className="text-center">
        <p className="text-sm font-medium text-primary-800 mb-1">
          לחצו על האזורים הפגועים ברכב
        </p>
        <p className="text-xs text-gray-400">
          ניתן לבחור מספר אזורים
        </p>
      </div>

      {/* Legend */}
      <div className="flex gap-4 justify-center text-xs text-gray-500">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-gray-100 border border-gray-300" />
          תקין
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-red-400/60 border border-red-500" />
          נזק
        </span>
      </div>

      {/* Car SVG */}
      <div className="relative w-full max-w-[320px]">
        {/* Direction indicators */}
        <div className="flex justify-between items-center mb-2 px-8">
          <span className="text-[10px] text-gray-400 font-medium">ימין</span>
          <span className="text-xs text-primary-600 font-semibold">
            קדמי
          </span>
          <span className="text-[10px] text-gray-400 font-medium">שמאל</span>
        </div>

        <svg
          viewBox="0 0 300 520"
          className="w-full"
          role="img"
          aria-label="תרשים רכב - לחץ על אזור לסימון נזק"
        >
          {/* Background shadow for depth */}
          <defs>
            <filter id="carShadow" x="-5%" y="-2%" width="110%" height="104%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.08" />
            </filter>
            <linearGradient id="unselectedGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </linearGradient>
            <linearGradient id="selectedGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fca5a5" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="hoverGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dbeafe" />
              <stop offset="100%" stopColor="#bfdbfe" />
            </linearGradient>
          </defs>

          {/* Car outline shadow */}
          <g filter="url(#carShadow)">
            {CAR_AREAS.map((area) => {
              const path = CAR_SVG_PATHS[area.id];
              if (!path) return null;
              const isSelected = selectedAreas.includes(area.id);
              const labelPos = CAR_LABEL_POSITIONS[area.id];

              return (
                <g key={area.id}>
                  <path
                    d={path}
                    className={`
                      cursor-pointer transition-all duration-200 outline-none
                      ${
                        isSelected
                          ? "fill-red-400/50 stroke-red-500 stroke-[2.5]"
                          : "fill-gray-50 stroke-gray-300 stroke-[1] hover:fill-blue-100 hover:stroke-blue-400 hover:stroke-[1.5]"
                      }
                    `}
                    style={{
                      filter: isSelected ? "drop-shadow(0 0 4px rgba(239, 68, 68, 0.3))" : undefined,
                    }}
                    onClick={() => onToggleArea(area.id)}
                    role="checkbox"
                    aria-checked={isSelected}
                    aria-label={area.label}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onToggleArea(area.id);
                      }
                    }}
                  >
                    <title>{area.label}</title>
                  </path>

                  {/* Area label inside SVG */}
                  {labelPos && (
                    <text
                      x={labelPos.x}
                      y={labelPos.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className={`
                        pointer-events-none select-none font-medium
                        ${isSelected ? "fill-red-800" : "fill-gray-500"}
                      `}
                      fontSize={labelPos.fontSize || 8}
                      direction="rtl"
                    >
                      {area.label}
                    </text>
                  )}

                  {/* Damage X mark for selected areas */}
                  {isSelected && labelPos && (
                    <>
                      <line
                        x1={labelPos.x - 4}
                        y1={(labelPos.y || 0) + 8}
                        x2={labelPos.x + 4}
                        y2={(labelPos.y || 0) + 16}
                        stroke="#dc2626"
                        strokeWidth="1.5"
                        className="pointer-events-none"
                      />
                      <line
                        x1={labelPos.x + 4}
                        y1={(labelPos.y || 0) + 8}
                        x2={labelPos.x - 4}
                        y2={(labelPos.y || 0) + 16}
                        stroke="#dc2626"
                        strokeWidth="1.5"
                        className="pointer-events-none"
                      />
                    </>
                  )}
                </g>
              );
            })}
          </g>

          {/* Wheel indicators */}
          <ellipse cx="48" cy="95" rx="8" ry="14" fill="#374151" opacity="0.3" />
          <ellipse cx="252" cy="95" rx="8" ry="14" fill="#374151" opacity="0.3" />
          <ellipse cx="48" cy="425" rx="8" ry="14" fill="#374151" opacity="0.3" />
          <ellipse cx="252" cy="425" rx="8" ry="14" fill="#374151" opacity="0.3" />

          {/* Headlights */}
          <ellipse cx="95" cy="18" rx="12" ry="5" fill="#fbbf24" opacity="0.3" />
          <ellipse cx="205" cy="18" rx="12" ry="5" fill="#fbbf24" opacity="0.3" />

          {/* Taillights */}
          <ellipse cx="95" cy="495" rx="12" ry="5" fill="#ef4444" opacity="0.2" />
          <ellipse cx="205" cy="495" rx="12" ry="5" fill="#ef4444" opacity="0.2" />
        </svg>

        {/* Bottom direction label */}
        <div className="text-center mt-2">
          <span className="text-xs text-primary-600 font-semibold">
            אחורי
          </span>
        </div>
      </div>

      {/* Selected count badge */}
      {selectedCount > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-2 text-center">
          <span className="text-sm font-medium text-red-700">
            {selectedCount === 1
              ? "אזור נזק אחד נבחר"
              : `${selectedCount} אזורי נזק נבחרו`}
          </span>
        </div>
      )}

      {/* Selected areas chips */}
      {selectedAreas.length > 0 && (
        <div className="flex flex-wrap gap-2 justify-center w-full">
          {selectedAreas.map((areaId) => {
            const area = CAR_AREAS.find((a) => a.id === areaId);
            if (!area) return null;
            return (
              <button
                key={areaId}
                type="button"
                onClick={() => onToggleArea(areaId)}
                className="px-3 py-2 bg-red-50 text-red-700 text-xs rounded-lg flex items-center gap-2 border border-red-200 hover:bg-red-100 hover:border-red-300 transition-colors cursor-pointer min-h-[36px]"
                aria-label={`הסר ${area.label}`}
              >
                <span className="text-red-400 text-[10px]">&#10005;</span>
                {area.label}
              </button>
            );
          })}
        </div>
      )}

      {error && (
        <p className="text-sm text-error font-medium" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
