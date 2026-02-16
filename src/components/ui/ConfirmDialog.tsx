"use client";

import type { ClaimFormData } from "@/lib/types";
import { CAR_AREAS } from "@/lib/constants";

interface ConfirmDialogProps {
  formData: ClaimFormData;
  onConfirm: () => void;
  onCancel: () => void;
  isSubmitting: boolean;
}

export default function ConfirmDialog({
  formData,
  onConfirm,
  onCancel,
  isSubmitting,
}: ConfirmDialogProps) {
  const photoCount = formData.damagePhotos.filter(Boolean).length;
  const docCount = formData.documents.length;
  const damagedLabels = formData.damagedAreas
    .map((id) => CAR_AREAS.find((a) => a.id === id)?.label || id)
    .join(", ");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div
        className="bg-white rounded-2xl max-w-md w-full shadow-2xl max-h-[85vh] overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
      >
        {/* Header */}
        <div className="p-5 border-b border-gray-100">
          <h2 id="confirm-title" className="text-lg font-bold text-primary-800">
            סיכום התביעה לפני שליחה
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            אנא וודאו שהפרטים נכונים
          </p>
        </div>

        {/* Body */}
        <div className="p-5 flex flex-col gap-4 text-sm">
          {/* Personal */}
          <div>
            <h3 className="font-semibold text-primary-700 mb-2">פרטי מבוטח</h3>
            <div className="bg-gray-50 rounded-lg p-3 flex flex-col gap-1.5">
              <Row label="שם" value={`${formData.firstName} ${formData.lastName}`} />
              <Row label="ת.ז." value={formData.idNumber} />
              <Row label="טלפון" value={formData.phone} ltr />
              {formData.email && <Row label="אימייל" value={formData.email} ltr />}
            </div>
          </div>

          {/* Event */}
          <div>
            <h3 className="font-semibold text-primary-700 mb-2">פרטי אירוע</h3>
            <div className="bg-gray-50 rounded-lg p-3 flex flex-col gap-1.5">
              <Row label="תאריך" value={formData.accidentDate} />
              <Row label="שעה" value={`${formData.accidentTimeHH}:${formData.accidentTimeMM}`} />
              <Row label="כתובת" value={formData.accidentAddress} />
            </div>
          </div>

          {/* Damage */}
          <div>
            <h3 className="font-semibold text-primary-700 mb-2">נזק ונספחים</h3>
            <div className="bg-gray-50 rounded-lg p-3 flex flex-col gap-1.5">
              <Row
                label="אזורי נזק"
                value={`${formData.damagedAreas.length} אזורים`}
              />
              {damagedLabels && (
                <p className="text-xs text-gray-400 ps-2">{damagedLabels}</p>
              )}
              <Row label="תמונות נזק" value={`${photoCount}`} />
              <Row label="מסמכים" value={`${docCount}`} />
              <StatusRow label="חתימה דיגיטלית" ok={!!formData.signature} />
              <StatusRow label="פרטי בנק" ok={!!formData.accountNumber} />
              <StatusRow
                label="אסמכתא בנק"
                ok={!!formData.bankProofFile}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-gray-100 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="flex-1 py-3 rounded-xl border border-gray-200 text-primary-700 font-medium text-sm hover:bg-gray-50 transition-colors disabled:opacity-50 cursor-pointer"
          >
            חזור לעריכה
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isSubmitting}
            className="flex-1 py-3 rounded-xl bg-primary-700 text-white font-medium text-sm hover:bg-primary-800 transition-colors disabled:opacity-50 cursor-pointer"
          >
            {isSubmitting ? "שולח..." : "אשר ושלח"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  ltr,
}: {
  label: string;
  value: string;
  ltr?: boolean;
}) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-gray-500">{label}</span>
      <span
        className="font-medium text-primary-800"
        dir={ltr ? "ltr" : undefined}
      >
        {value}
      </span>
    </div>
  );
}

function StatusRow({ label, ok }: { label: string; ok: boolean }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-gray-500">{label}</span>
      <span className={ok ? "text-green-600" : "text-gray-300"}>
        {ok ? "✓" : "—"}
      </span>
    </div>
  );
}
