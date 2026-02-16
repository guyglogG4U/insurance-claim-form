"use client";

import { useEffect, useRef } from "react";
import { useClaimStore } from "@/lib/store";
import { useFormNavigation } from "@/hooks/useFormNavigation";
import StepLayout from "@/components/layout/StepLayout";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import RadioGroup from "@/components/ui/RadioGroup";
import Textarea from "@/components/ui/Textarea";
import Checkbox from "@/components/ui/Checkbox";
import DatePicker from "@/components/ui/DatePicker";
import FileUpload from "@/components/ui/FileUpload";
import Button from "@/components/ui/Button";
import FormSection from "@/components/form/FormSection";
import CarDiagram from "@/components/car-diagram/CarDiagram";
import { LABELS, ISRAELI_BANKS } from "@/lib/constants";

export default function Step3Damage() {
  const formData = useClaimStore((s) => s.formData);
  const updateField = useClaimStore((s) => s.updateField);
  const errors = useClaimStore((s) => s.errors);
  const addThirdParty = useClaimStore((s) => s.addThirdParty);
  const updateThirdParty = useClaimStore((s) => s.updateThirdParty);
  const removeThirdParty = useClaimStore((s) => s.removeThirdParty);
  const updateDriver = useClaimStore((s) => s.updateDriver);
  const setDriver = useClaimStore((s) => s.setDriver);
  const { goNext, goBack } = useFormNavigation(3);
  const smartDefaultsApplied = useRef(false);

  // Smart defaults: pre-fill bank details from personal info (Step 1)
  useEffect(() => {
    if (smartDefaultsApplied.current) return;
    smartDefaultsApplied.current = true;

    if (!formData.bankFirstName && formData.firstName) {
      updateField("bankFirstName", formData.firstName);
    }
    if (!formData.bankLastName && formData.lastName) {
      updateField("bankLastName", formData.lastName);
    }
    if (!formData.bankIdNumber && formData.idNumber) {
      updateField("bankIdNumber", formData.idNumber);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const showThirdParty = formData.otherVehicles === "other";
  const showDriverDetails = formData.driverIsInsured === false;

  return (
    <StepLayout stepNumber={3} onNext={goNext} onBack={goBack}>
      {/* 1. Car damage diagram */}
      <FormSection
        title={LABELS.damageSection}
        description={LABELS.damageInstruction}
      >
        <CarDiagram
          selectedAreas={formData.damagedAreas}
          onToggleArea={(areaId) => {
            const current = formData.damagedAreas;
            const updated = current.includes(areaId)
              ? current.filter((a) => a !== areaId)
              : [...current, areaId];
            updateField("damagedAreas", updated);
          }}
          error={errors.damagedAreas}
        />
      </FormSection>

      {/* 2. Accident photos */}
      <FormSection
        title={LABELS.documentsSection}
        description={LABELS.documentsHelp}
      >
        <FileUpload
          fieldId="damagePhotos"
          label={LABELS.damagePhotos}
          helpText={LABELS.damagePhotosHelp}
          files={formData.damagePhotos}
          onFilesChange={(files) => updateField("damagePhotos", files)}
          accept="image/*"
          multiple
          maxFiles={10}
        />
      </FormSection>

      {/* 3. Third party (conditional) */}
      {showThirdParty && (
        <FormSection title={LABELS.thirdPartySection}>
          {formData.thirdParties.length === 0 && (
            <p className="text-sm text-gray-500">
              לא הוספת פרטי צד ג׳ עדיין. לחץ למטה להוספה.
            </p>
          )}

          {formData.thirdParties.map((tp, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-4 flex flex-col gap-4 border border-gray-100"
              id={`field-thirdParties.${index}`}
            >
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-primary-700">
                  צד ג׳ {index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeThirdParty(index)}
                  className="text-xs text-error hover:text-error/70 underline cursor-pointer"
                >
                  {LABELS.removeThirdParty}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  fieldId={`thirdParties.${index}.firstName`}
                  label={LABELS.thirdPartyFirst}
                  value={tp.firstName}
                  onChange={(e) =>
                    updateThirdParty(index, { firstName: e.target.value })
                  }
                  error={errors[`thirdParties.${index}.firstName`]}
                  required
                />
                <Input
                  fieldId={`thirdParties.${index}.lastName`}
                  label={LABELS.thirdPartyLast}
                  value={tp.lastName}
                  onChange={(e) =>
                    updateThirdParty(index, { lastName: e.target.value })
                  }
                  error={errors[`thirdParties.${index}.lastName`]}
                  required
                />
              </div>

              <Input
                fieldId={`thirdParties.${index}.plateNumber`}
                label={LABELS.thirdPartyPlate}
                value={tp.plateNumber}
                onChange={(e) =>
                  updateThirdParty(index, { plateNumber: e.target.value })
                }
                error={errors[`thirdParties.${index}.plateNumber`]}
                required
                dir="ltr"
              />

              <Input
                fieldId={`thirdParties.${index}.licenseNumber`}
                label={LABELS.thirdPartyLicense}
                value={tp.licenseNumber}
                onChange={(e) =>
                  updateThirdParty(index, { licenseNumber: e.target.value })
                }
                dir="ltr"
              />

              <Textarea
                fieldId={`thirdParties.${index}.damageDescription`}
                label={LABELS.thirdPartyDamage}
                value={tp.damageDescription}
                onChange={(e) =>
                  updateThirdParty(index, {
                    damageDescription: e.target.value,
                  })
                }
              />
            </div>
          ))}

          <Button variant="secondary" onClick={addThirdParty}>
            {LABELS.addThirdParty}
          </Button>

          {errors.thirdParties && (
            <p className="text-sm text-error" role="alert" id="field-thirdParties">
              {errors.thirdParties}
            </p>
          )}

          <p className="text-xs text-gray-500 leading-relaxed mt-2">
            {LABELS.thirdPartyAuthText}
          </p>
        </FormSection>
      )}

      {/* 4. Repair path & assessor */}
      <FormSection title={LABELS.repairSection}>
        <RadioGroup
          fieldId="repairPath"
          label={LABELS.repairPath}
          value={formData.repairPath}
          onChange={(val) =>
            updateField("repairPath", val as "insurer_garage" | "private_garage" | "undecided")
          }
          options={[
            { value: "undecided", label: LABELS.repairPathUndecided },
            { value: "insurer_garage", label: LABELS.repairPathInsurer },
            { value: "private_garage", label: LABELS.repairPathPrivate },
          ]}
          error={errors.repairPath}
          direction="vertical"
        />

        {/* Benefits of insurer garage */}
        <div className="bg-primary-50 rounded-xl p-4 text-sm">
          <p className="font-medium text-primary-800 mb-2">
            {LABELS.repairBenefits}
          </p>
          <ul className="flex flex-col gap-1.5 text-primary-700">
            <li className="flex items-start gap-2">
              <span className="text-success mt-0.5">&#10003;</span>
              {LABELS.repairBenefit1}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-success mt-0.5">&#10003;</span>
              {LABELS.repairBenefit2}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-success mt-0.5">&#10003;</span>
              {LABELS.repairBenefit3}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-success mt-0.5">&#10003;</span>
              {LABELS.repairBenefit4}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-success mt-0.5">&#10003;</span>
              {LABELS.repairBenefit5}
            </li>
          </ul>
        </div>

        <RadioGroup
          fieldId="assessorType"
          label={LABELS.assessorType}
          value={formData.assessorType}
          onChange={(val) =>
            updateField("assessorType", val as "in_agreement" | "not_in_agreement")
          }
          options={[
            { value: "in_agreement", label: LABELS.assessorInAgreement },
            {
              value: "not_in_agreement",
              label: LABELS.assessorNotInAgreement,
            },
          ]}
        />
      </FormSection>

      {/* 5. Driver details */}
      <FormSection title={LABELS.driverSection}>
        <Checkbox
          fieldId="driverIsInsured"
          label={LABELS.driverIsInsured}
          checked={formData.driverIsInsured === true}
          onChange={(checked) => {
            updateField("driverIsInsured", checked);
            if (checked) {
              setDriver(null);
            } else {
              setDriver({
                firstName: "",
                lastName: "",
                idNumber: "",
                birthDate: "",
                phone: "",
              });
            }
          }}
          error={errors.driverIsInsured}
        />

        {showDriverDetails && formData.driver && (
          <div className="bg-gray-50 rounded-xl p-4 flex flex-col gap-4 border border-gray-100">
            <div className="grid grid-cols-2 gap-4">
              <Input
                fieldId="driver.firstName"
                label={LABELS.firstName}
                value={formData.driver.firstName}
                onChange={(e) => updateDriver({ firstName: e.target.value })}
                error={errors["driver.firstName"]}
                required
              />
              <Input
                fieldId="driver.lastName"
                label={LABELS.lastName}
                value={formData.driver.lastName}
                onChange={(e) => updateDriver({ lastName: e.target.value })}
                error={errors["driver.lastName"]}
                required
              />
            </div>

            <Input
              fieldId="driver.idNumber"
              label={LABELS.idNumber}
              value={formData.driver.idNumber}
              onChange={(e) => updateDriver({ idNumber: e.target.value })}
              error={errors["driver.idNumber"]}
              required
              inputMode="numeric"
              maxLength={9}
              dir="ltr"
            />

            <DatePicker
              fieldId="driver.birthDate"
              label={LABELS.birthDate}
              value={formData.driver.birthDate}
              onChange={(val) => updateDriver({ birthDate: val })}
              error={errors["driver.birthDate"]}
              required
              max={new Date().toISOString().split("T")[0]}
            />

            <Input
              fieldId="driver.phone"
              label={LABELS.phone}
              value={formData.driver.phone}
              onChange={(e) => updateDriver({ phone: e.target.value })}
              error={errors["driver.phone"]}
              required
              type="tel"
              inputMode="tel"
              dir="ltr"
            />

            <p className="text-xs text-gray-500">{LABELS.driverConsent}</p>
          </div>
        )}
      </FormSection>

      {/* 6. Bank details */}
      <FormSection
        title={LABELS.bankSection}
      >
        <div className="grid grid-cols-2 gap-4">
          <Input
            fieldId="bankFirstName"
            label={LABELS.bankFirstName}
            value={formData.bankFirstName}
            onChange={(e) => updateField("bankFirstName", e.target.value)}
            error={errors.bankFirstName}
            required
          />
          <Input
            fieldId="bankLastName"
            label={LABELS.bankLastName}
            value={formData.bankLastName}
            onChange={(e) => updateField("bankLastName", e.target.value)}
            error={errors.bankLastName}
            required
          />
        </div>

        <Input
          fieldId="bankIdNumber"
          label={LABELS.bankIdNumber}
          value={formData.bankIdNumber}
          onChange={(e) => updateField("bankIdNumber", e.target.value)}
          error={errors.bankIdNumber}
          required
          inputMode="numeric"
          maxLength={9}
          dir="ltr"
        />

        <Select
          fieldId="bankName"
          label={LABELS.bankName}
          value={formData.bankName}
          onChange={(val) => updateField("bankName", val)}
          options={ISRAELI_BANKS.map((b) => ({
            value: `${b.code} ${b.name}`,
            label: `${b.code} ${b.name}`,
          }))}
          error={errors.bankName}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            fieldId="branchNumber"
            label={LABELS.branchNumber}
            value={formData.branchNumber}
            onChange={(e) => updateField("branchNumber", e.target.value)}
            error={errors.branchNumber}
            required
            inputMode="numeric"
            dir="ltr"
          />
          <Input
            fieldId="accountNumber"
            label={LABELS.accountNumber}
            value={formData.accountNumber}
            onChange={(e) => updateField("accountNumber", e.target.value)}
            error={errors.accountNumber}
            required
            inputMode="numeric"
            dir="ltr"
          />
        </div>

        <FileUpload
          fieldId="bankProof"
          label={LABELS.bankProofLabel}
          helpText={LABELS.bankProofHelp}
          files={formData.bankProofFile ? [formData.bankProofFile] : []}
          onFilesChange={(files) =>
            updateField("bankProofFile", files[0] ?? null)
          }
          accept="image/*,.pdf"
          multiple={false}
          maxFiles={1}
        />
      </FormSection>
    </StepLayout>
  );
}
