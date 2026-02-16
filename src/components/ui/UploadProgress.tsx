"use client";

interface UploadProgressProps {
  stage: "validating" | "uploading" | "saving";
  uploadProgress?: { completed: number; total: number };
}

export default function UploadProgress({
  stage,
  uploadProgress,
}: UploadProgressProps) {
  const stageText = {
    validating: "מאמת נתונים...",
    uploading: uploadProgress
      ? `מעלה קבצים... (${uploadProgress.completed}/${uploadProgress.total})`
      : "מעלה קבצים...",
    saving: "שומר תביעה...",
  };

  const percent =
    stage === "validating"
      ? 10
      : stage === "uploading" && uploadProgress
        ? 20 + (uploadProgress.completed / Math.max(uploadProgress.total, 1)) * 60
        : stage === "saving"
          ? 90
          : 50;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-sm w-full shadow-2xl p-8 text-center">
        {/* Spinner */}
        <div className="mx-auto w-12 h-12 mb-5">
          <svg className="animate-spin w-full h-full" viewBox="0 0 24 24">
            <circle
              className="opacity-20"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              color="#1e3a5f"
            />
            <path
              className="opacity-75"
              fill="none"
              stroke="#1e3a5f"
              strokeWidth="3"
              strokeLinecap="round"
              d="M12 2a10 10 0 0 1 10 10"
            />
          </svg>
        </div>

        <p className="text-base font-semibold text-primary-800 mb-3">
          {stageText[stage]}
        </p>

        {/* Progress bar */}
        <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
          <div
            className="bg-primary-600 h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>

        <p className="text-xs text-gray-400 mt-3">
          אנא המתינו, הנתונים נשלחים...
        </p>
      </div>
    </div>
  );
}
