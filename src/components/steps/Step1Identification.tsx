"use client";

import { useClaimStore } from "@/lib/store";
import { useFormNavigation } from "@/hooks/useFormNavigation";
import StepLayout from "@/components/layout/StepLayout";
import Input from "@/components/ui/Input";
import RadioGroup from "@/components/ui/RadioGroup";
import DatePicker from "@/components/ui/DatePicker";
import FormSection from "@/components/form/FormSection";
import { LABELS } from "@/lib/constants";

export default function Step1Identification() {
  const formData = useClaimStore((s) => s.formData);
  const updateField = useClaimStore((s) => s.updateField);
  const errors = useClaimStore((s) => s.errors);
  const { goNext } = useFormNavigation(1);

  return (
    <StepLayout stepNumber={1} onNext={goNext} showBack={false}>
      <FormSection title="פרטי זיהוי">
        <Input
          fieldId="idNumber"
          label={LABELS.idNumber}
          value={formData.idNumber}
          onChange={(e) => updateField("idNumber", e.target.value)}
          error={errors.idNumber}
          required
          inputMode="numeric"
          maxLength={9}
          dir="ltr"
          placeholder="000000000"
        />
        <Input
          fieldId="policyNumber"
          label={LABELS.policyNumber}
          value={formData.policyNumber}
          onChange={(e) => updateField("policyNumber", e.target.value)}
          error={errors.policyNumber}
          required
          dir="ltr"
        />
      </FormSection>

      <FormSection title="פרטים אישיים">
        <div className="grid grid-cols-2 gap-4">
          <Input
            fieldId="firstName"
            label={LABELS.firstName}
            value={formData.firstName}
            onChange={(e) => updateField("firstName", e.target.value)}
            error={errors.firstName}
            required
          />
          <Input
            fieldId="lastName"
            label={LABELS.lastName}
            value={formData.lastName}
            onChange={(e) => updateField("lastName", e.target.value)}
            error={errors.lastName}
            required
          />
        </div>

        <Input
          fieldId="phone"
          label={LABELS.phone}
          value={formData.phone}
          onChange={(e) => updateField("phone", e.target.value)}
          error={errors.phone}
          required
          type="tel"
          inputMode="tel"
          dir="ltr"
          placeholder="05X-XXXXXXX"
        />

        <Input
          fieldId="email"
          label={LABELS.email}
          value={formData.email}
          onChange={(e) => updateField("email", e.target.value)}
          error={errors.email}
          required
          type="email"
          inputMode="email"
          dir="ltr"
          placeholder="email@example.com"
        />

        <DatePicker
          fieldId="birthDate"
          label={LABELS.birthDate}
          value={formData.birthDate}
          onChange={(val) => updateField("birthDate", val)}
          error={errors.birthDate}
          required
          max={new Date().toISOString().split("T")[0]}
        />
      </FormSection>

      <FormSection title="מעורבות רכב">
        <RadioGroup
          fieldId="vehicleInvolved"
          label={LABELS.vehicleInvolved}
          value={formData.vehicleInvolved}
          onChange={(val) => updateField("vehicleInvolved", val as "yes" | "no")}
          options={[
            { value: "yes", label: "כן" },
            { value: "no", label: "לא" },
          ]}
          error={errors.vehicleInvolved}
        />
      </FormSection>
    </StepLayout>
  );
}
