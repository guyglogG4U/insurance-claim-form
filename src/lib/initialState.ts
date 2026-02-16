import type { ClaimFormData, FormMeta } from "./types";

export function createInitialFormData(): ClaimFormData {
  return {
    idNumber: "",
    policyNumber: "",
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    birthDate: "",
    vehicleInvolved: "",

    accidentDate: "",
    accidentTimeHH: "",
    accidentTimeMM: "",
    accidentAddress: "",
    policeInvolved: "",
    accidentType: "",
    naturalDamage: "",
    injuries: "",
    otherVehicles: "",
    description: "",

    damagedAreas: [],
    damagePhotos: [],
    thirdParties: [],
    repairPath: "",
    assessorType: "",
    driverIsInsured: true,
    driver: null,
    bankFirstName: "",
    bankLastName: "",
    bankIdNumber: "",
    bankName: "",
    branchNumber: "",
    accountNumber: "",
    bankProofFile: null,
    documents: [],

    declarationAccepted: false,
    signature: null,
    submittedAt: null,
    submissionKey: null,
  };
}

export function createInitialMeta(): FormMeta {
  return {
    currentStep: 1,
    lastSavedAt: null,
    completedSteps: [],
  };
}
