"use client";

import { useClaimStore } from "@/lib/store";
import { useFormNavigation } from "@/hooks/useFormNavigation";
import StepLayout from "@/components/layout/StepLayout";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import RadioGroup from "@/components/ui/RadioGroup";
import Textarea from "@/components/ui/Textarea";
import DatePicker from "@/components/ui/DatePicker";
import FormSection from "@/components/form/FormSection";
import { LABELS, HOURS, MINUTES } from "@/lib/constants";

export default function Step2Event() {
  const formData = useClaimStore((s) => s.formData);
  const updateField = useClaimStore((s) => s.updateField);
  const errors = useClaimStore((s) => s.errors);
  const { goNext, goBack } = useFormNavigation(2);

  return (
    <StepLayout stepNumber={2} onNext={goNext} onBack={goBack}>
      <FormSection title="מתי ואיפה">
        <DatePicker
          fieldId="accidentDate"
          label={LABELS.accidentDate}
          value={formData.accidentDate}
          onChange={(val) => updateField("accidentDate", val)}
          error={errors.accidentDate}
          required
          max={new Date().toISOString().split("T")[0]}
        />

        <div id="field-accidentTime">
          <span className="text-sm font-medium text-primary-800 block mb-1.5">
            {LABELS.accidentTime}
            <span className="text-error me-1">*</span>
          </span>
          <div className="flex gap-3 items-center">
            <Select
              fieldId="accidentTimeHH"
              label=""
              value={formData.accidentTimeHH}
              onChange={(val) => updateField("accidentTimeHH", val)}
              options={HOURS.map((h) => ({ value: h, label: h }))}
              placeholder="שעה"
              required
            />
            <span className="text-lg font-bold text-gray-400">:</span>
            <Select
              fieldId="accidentTimeMM"
              label=""
              value={formData.accidentTimeMM}
              onChange={(val) => updateField("accidentTimeMM", val)}
              options={MINUTES.map((m) => ({ value: m, label: m }))}
              placeholder="דקות"
              required
            />
          </div>
          {errors.accidentTime && (
            <p className="text-sm text-error mt-1" role="alert">
              {errors.accidentTime}
            </p>
          )}
        </div>

        <Input
          fieldId="accidentAddress"
          label={LABELS.accidentAddress}
          value={formData.accidentAddress}
          onChange={(e) => updateField("accidentAddress", e.target.value)}
          error={errors.accidentAddress}
          required
          placeholder="עיר, רחוב, מספר"
        />
      </FormSection>

      <FormSection title="פרטי האירוע">
        <RadioGroup
          fieldId="policeInvolved"
          label={LABELS.policeInvolved}
          value={formData.policeInvolved}
          onChange={(val) => updateField("policeInvolved", val as "yes" | "no")}
          options={[
            { value: "yes", label: "כן" },
            { value: "no", label: "לא" },
          ]}
          error={errors.policeInvolved}
        />

        <RadioGroup
          fieldId="accidentType"
          label={LABELS.accidentType}
          value={formData.accidentType}
          onChange={(val) => updateField("accidentType", val as "driving" | "parking")}
          options={[
            { value: "driving", label: LABELS.accidentTypeDriving },
            { value: "parking", label: LABELS.accidentTypeParking },
          ]}
          error={errors.accidentType}
        />

        <RadioGroup
          fieldId="naturalDamage"
          label={LABELS.naturalDamage}
          value={formData.naturalDamage}
          onChange={(val) => updateField("naturalDamage", val as "yes" | "no")}
          options={[
            { value: "yes", label: "כן" },
            { value: "no", label: "לא" },
          ]}
          error={errors.naturalDamage}
        />

        <RadioGroup
          fieldId="injuries"
          label={LABELS.injuries}
          value={formData.injuries}
          onChange={(val) => updateField("injuries", val as "yes" | "no")}
          options={[
            { value: "yes", label: "כן" },
            { value: "no", label: "לא" },
          ]}
          error={errors.injuries}
        />

        <RadioGroup
          fieldId="otherVehicles"
          label={LABELS.otherVehicles}
          value={formData.otherVehicles}
          onChange={(val) => updateField("otherVehicles", val as "own" | "other")}
          options={[
            { value: "own", label: LABELS.otherVehiclesOwn },
            { value: "other", label: LABELS.otherVehiclesOther },
          ]}
          error={errors.otherVehicles}
        />
      </FormSection>

      <FormSection title="תיאור המקרה">
        <Textarea
          fieldId="description"
          label={LABELS.description}
          value={formData.description}
          onChange={(e) => updateField("description", e.target.value)}
          error={errors.description}
          helpText={LABELS.descriptionHelp}
          required
          showCount
          placeholder="תאר/י את נסיבות התאונה..."
        />
      </FormSection>
    </StepLayout>
  );
}
