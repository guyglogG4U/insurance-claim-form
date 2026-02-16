import type { ClaimFormData } from "./types";
import { VALIDATION_MESSAGES } from "./constants";

export function isValidIsraeliId(id: string): boolean {
  const cleaned = id.replace(/\D/g, "");
  if (cleaned.length === 0 || cleaned.length > 9) return false;
  const padded = cleaned.padStart(9, "0");

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    let digit = parseInt(padded[i], 10) * ((i % 2) + 1);
    if (digit > 9) digit -= 9;
    sum += digit;
  }
  return sum % 10 === 0;
}

export function isValidIsraeliPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-()]/g, "");
  return /^05\d{8}$/.test(cleaned);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

type ErrorMap = Record<string, string>;

export function validateStep(step: number, data: ClaimFormData): ErrorMap {
  switch (step) {
    case 1:
      return validateStep1(data);
    case 2:
      return validateStep2(data);
    case 3:
      return validateStep3(data);
    case 4:
      return validateStep4(data);
    default:
      return {};
  }
}

function validateStep1(data: ClaimFormData): ErrorMap {
  const errors: ErrorMap = {};

  if (!data.idNumber.trim()) {
    errors.idNumber = VALIDATION_MESSAGES.required;
  } else if (!isValidIsraeliId(data.idNumber)) {
    errors.idNumber = VALIDATION_MESSAGES.invalidId;
  }

  if (!data.policyNumber.trim()) errors.policyNumber = VALIDATION_MESSAGES.required;
  if (!data.firstName.trim()) errors.firstName = VALIDATION_MESSAGES.required;
  if (!data.lastName.trim()) errors.lastName = VALIDATION_MESSAGES.required;

  if (!data.phone.trim()) {
    errors.phone = VALIDATION_MESSAGES.required;
  } else if (!isValidIsraeliPhone(data.phone)) {
    errors.phone = VALIDATION_MESSAGES.invalidPhone;
  }

  if (!data.email.trim()) {
    errors.email = VALIDATION_MESSAGES.required;
  } else if (!isValidEmail(data.email)) {
    errors.email = VALIDATION_MESSAGES.invalidEmail;
  }

  if (!data.birthDate) errors.birthDate = VALIDATION_MESSAGES.required;
  if (!data.vehicleInvolved) errors.vehicleInvolved = VALIDATION_MESSAGES.required;

  return errors;
}

function validateStep2(data: ClaimFormData): ErrorMap {
  const errors: ErrorMap = {};

  if (!data.accidentDate) errors.accidentDate = VALIDATION_MESSAGES.required;
  if (!data.accidentTimeHH || !data.accidentTimeMM)
    errors.accidentTime = VALIDATION_MESSAGES.required;
  if (!data.accidentAddress.trim())
    errors.accidentAddress = VALIDATION_MESSAGES.required;
  if (!data.policeInvolved) errors.policeInvolved = VALIDATION_MESSAGES.required;
  if (!data.accidentType) errors.accidentType = VALIDATION_MESSAGES.required;
  if (!data.naturalDamage) errors.naturalDamage = VALIDATION_MESSAGES.required;
  if (!data.injuries) errors.injuries = VALIDATION_MESSAGES.required;
  if (!data.otherVehicles) errors.otherVehicles = VALIDATION_MESSAGES.required;

  if (!data.description.trim()) {
    errors.description = VALIDATION_MESSAGES.required;
  } else if (data.description.trim().length < 20) {
    errors.description = VALIDATION_MESSAGES.descriptionTooShort;
  }

  return errors;
}

function validateStep3(data: ClaimFormData): ErrorMap {
  const errors: ErrorMap = {};

  if (data.damagedAreas.length === 0)
    errors.damagedAreas = VALIDATION_MESSAGES.selectDamageArea;

  if (data.otherVehicles === "other") {
    if (data.thirdParties.length === 0) {
      errors.thirdParties = VALIDATION_MESSAGES.required;
    }
    data.thirdParties.forEach((tp, i) => {
      if (!tp.firstName.trim())
        errors[`thirdParties.${i}.firstName`] = VALIDATION_MESSAGES.required;
      if (!tp.lastName.trim())
        errors[`thirdParties.${i}.lastName`] = VALIDATION_MESSAGES.required;
      if (!tp.plateNumber.trim())
        errors[`thirdParties.${i}.plateNumber`] = VALIDATION_MESSAGES.required;
    });
  }

  if (!data.repairPath) errors.repairPath = VALIDATION_MESSAGES.required;

  if (!data.driverIsInsured) {
    if (!data.driver?.firstName?.trim())
      errors["driver.firstName"] = VALIDATION_MESSAGES.required;
    if (!data.driver?.lastName?.trim())
      errors["driver.lastName"] = VALIDATION_MESSAGES.required;
    if (!data.driver?.idNumber?.trim()) {
      errors["driver.idNumber"] = VALIDATION_MESSAGES.required;
    } else if (!isValidIsraeliId(data.driver.idNumber)) {
      errors["driver.idNumber"] = VALIDATION_MESSAGES.invalidId;
    }
    if (!data.driver?.birthDate)
      errors["driver.birthDate"] = VALIDATION_MESSAGES.required;
    if (!data.driver?.phone?.trim()) {
      errors["driver.phone"] = VALIDATION_MESSAGES.required;
    } else if (!isValidIsraeliPhone(data.driver.phone)) {
      errors["driver.phone"] = VALIDATION_MESSAGES.invalidPhone;
    }
  }

  if (!data.bankFirstName.trim())
    errors.bankFirstName = VALIDATION_MESSAGES.required;
  if (!data.bankLastName.trim())
    errors.bankLastName = VALIDATION_MESSAGES.required;
  if (!data.bankIdNumber.trim())
    errors.bankIdNumber = VALIDATION_MESSAGES.required;
  if (!data.bankName) errors.bankName = VALIDATION_MESSAGES.required;
  if (!data.branchNumber.trim())
    errors.branchNumber = VALIDATION_MESSAGES.required;
  if (!data.accountNumber.trim())
    errors.accountNumber = VALIDATION_MESSAGES.required;

  return errors;
}

function validateStep4(data: ClaimFormData): ErrorMap {
  const errors: ErrorMap = {};

  if (!data.declarationAccepted)
    errors.declarationAccepted = VALIDATION_MESSAGES.declarationRequired;
  if (!data.signature)
    errors.signature = VALIDATION_MESSAGES.signatureRequired;

  return errors;
}
