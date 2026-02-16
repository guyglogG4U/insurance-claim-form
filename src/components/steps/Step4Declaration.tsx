"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useClaimStore } from "@/lib/store";
import { validateStep } from "@/lib/validation";
import StepLayout from "@/components/layout/StepLayout";
import Checkbox from "@/components/ui/Checkbox";
import SignatureCanvas from "@/components/ui/SignatureCanvas";
import FormSection from "@/components/form/FormSection";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import UploadProgress from "@/components/ui/UploadProgress";
import { LABELS } from "@/lib/constants";

type SubmitStage = "validating" | "uploading" | "saving";

export default function Step4Declaration() {
  const formData = useClaimStore((s) => s.formData);
  const updateField = useClaimStore((s) => s.updateField);
  const errors = useClaimStore((s) => s.errors);
  const setErrors = useClaimStore((s) => s.setErrors);
  const markStepComplete = useClaimStore((s) => s.markStepComplete);
  const resetForm = useClaimStore((s) => s.resetForm);
  const router = useRouter();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitStage, setSubmitStage] = useState<SubmitStage>("validating");
  const submittingRef = useRef(false);

  // Count total files
  const totalFiles =
    formData.damagePhotos.filter(Boolean).length +
    (formData.signature ? 1 : 0) +
    (formData.bankProofFile ? 1 : 0) +
    formData.documents.filter((d) => d.dataUrl).length;

  // Step 1: Validate and show confirmation dialog
  const handleNext = useCallback(() => {
    const stepErrors = validateStep(4, formData);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      setTimeout(() => {
        document
          .getElementById("error-summary")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
      return;
    }
    setShowConfirm(true);
  }, [formData, setErrors]);

  // Step 2: User confirmed → submit
  const handleConfirmSubmit = useCallback(async () => {
    // Double-click guard
    if (submittingRef.current) return;
    submittingRef.current = true;

    setIsSubmitting(true);
    setSubmitError(null);
    setShowConfirm(false);
    setSubmitStage("validating");

    try {
      // Generate idempotency key
      const submissionKey = crypto.randomUUID();
      const submittedAt = new Date().toISOString();

      setSubmitStage(totalFiles > 0 ? "uploading" : "saving");

      // Send all data to API (including base64 files)
      const response = await fetch("/api/submit-claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          submittedAt,
          submissionKey,
        }),
      });

      const result = await response.json();

      // Handle duplicate
      if (result.error === "duplicate") {
        setSubmitError(
          `כבר הוגשה תביעה עבור אירוע זה (מספר: ${result.existingClaimId})`
        );
        setIsSubmitting(false);
        submittingRef.current = false;
        return;
      }

      // Handle rate limit
      if (result.error === "rate_limit") {
        setSubmitError(result.message);
        setIsSubmitting(false);
        submittingRef.current = false;
        return;
      }

      if (!result.success) {
        throw new Error(result.error || "שגיאה בשמירת הנתונים");
      }

      setSubmitStage("saving");

      // Success!
      markStepComplete(4);
      updateField("submittedAt", submittedAt);

      // Store claim result for done page, then reset form
      const claimId = result.claimId;
      const attachmentInfo =
        result.attachments?.failed > 0
          ? `&uploadFailed=${result.attachments.failed}`
          : "";

      // Reset form to prevent re-submission from localStorage
      setTimeout(() => resetForm(), 500);

      router.push(`/done?claimId=${encodeURIComponent(claimId)}${attachmentInfo}`);
    } catch (err) {
      console.error("Submit error:", err);
      setSubmitError("אירעה שגיאה בשליחת הטופס. אנא נסו שוב.");
      setIsSubmitting(false);
      submittingRef.current = false;
    }
  }, [formData, totalFiles, markStepComplete, updateField, resetForm, router]);

  const goBack = () => {
    router.push("/step/3");
  };

  return (
    <>
      <StepLayout
        stepNumber={4}
        onNext={handleNext}
        onBack={goBack}
        nextLabel={isSubmitting ? "שולח..." : LABELS.submit}
        isNextDisabled={isSubmitting}
      >
        <FormSection title={LABELS.declarationTitle}>
          {/* Legal declaration text */}
          <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
            <p className="text-sm leading-relaxed text-primary-800">
              {LABELS.declarationText}
            </p>
          </div>

          {/* Declaration checkbox */}
          <Checkbox
            fieldId="declarationAccepted"
            label={LABELS.declarationAccept}
            checked={formData.declarationAccepted}
            onChange={(checked) => updateField("declarationAccepted", checked)}
            error={errors.declarationAccepted}
          />
        </FormSection>

        <FormSection title="חתימה דיגיטלית">
          <SignatureCanvas
            fieldId="signature"
            label={LABELS.signatureLabel}
            value={formData.signature}
            onChange={(dataUrl) => updateField("signature", dataUrl)}
            error={errors.signature}
          />
        </FormSection>

        {/* Attachment summary */}
        {totalFiles > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-800 font-medium">
              {totalFiles} קבצים יצורפו לתביעה
            </p>
            <p className="text-xs text-blue-600 mt-1">
              כולל תמונות נזק, חתימה דיגיטלית ומסמכים
            </p>
          </div>
        )}

        {/* Submit error */}
        {submitError && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
            <p className="text-sm text-red-700 font-medium">{submitError}</p>
          </div>
        )}

        {/* Submission date */}
        <div className="text-xs text-gray-400 text-center">
          תאריך הגשה: {new Date().toLocaleDateString("he-IL")}
        </div>
      </StepLayout>

      {/* Confirmation dialog */}
      {showConfirm && (
        <ConfirmDialog
          formData={formData}
          onConfirm={handleConfirmSubmit}
          onCancel={() => setShowConfirm(false)}
          isSubmitting={isSubmitting}
        />
      )}

      {/* Upload progress overlay */}
      {isSubmitting && (
        <UploadProgress
          stage={submitStage}
          uploadProgress={
            submitStage === "uploading"
              ? { completed: 0, total: totalFiles }
              : undefined
          }
        />
      )}
    </>
  );
}
