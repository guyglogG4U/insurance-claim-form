export type AccidentType = "driving" | "parking";
export type OtherVehicles = "own" | "other";
export type RepairPath = "insurer_garage" | "private_garage" | "undecided";
export type AssessorType = "in_agreement" | "not_in_agreement";
export type YesNo = "yes" | "no" | "";
export type DocumentType =
  | "police_report"
  | "id_card"
  | "vehicle_license"
  | "driver_license"
  | "bank_proof"
  | "assessor_report"
  | "other";

export interface ThirdParty {
  firstName: string;
  lastName: string;
  plateNumber: string;
  licenseNumber: string;
  damageDescription: string;
}

export interface DriverDetails {
  firstName: string;
  lastName: string;
  idNumber: string;
  birthDate: string;
  phone: string;
}

export interface UploadedDocument {
  id: string;
  type: DocumentType;
  dataUrl: string;
  fileName: string;
  fileSize: number;
}

export interface ClaimFormData {
  // Screen 1 - Identification
  idNumber: string;
  policyNumber: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  birthDate: string;
  vehicleInvolved: YesNo;

  // Screen 2 - Event Details
  accidentDate: string;
  accidentTimeHH: string;
  accidentTimeMM: string;
  accidentAddress: string;
  policeInvolved: YesNo;
  accidentType: AccidentType | "";
  naturalDamage: YesNo;
  injuries: YesNo;
  otherVehicles: OtherVehicles | "";
  description: string;

  // Screen 3 - Damage, Third Party, Bank
  damagedAreas: string[];
  damagePhotos: string[];
  thirdParties: ThirdParty[];
  repairPath: RepairPath | "";
  assessorType: AssessorType | "";
  driverIsInsured: boolean;
  driver: DriverDetails | null;
  bankFirstName: string;
  bankLastName: string;
  bankIdNumber: string;
  bankName: string;
  branchNumber: string;
  accountNumber: string;
  bankProofFile: string | null;
  documents: UploadedDocument[];

  // Screen 4 - Declaration
  declarationAccepted: boolean;
  signature: string | null;
  submittedAt: string | null;
  submissionKey: string | null;
}

export interface FormMeta {
  currentStep: number;
  lastSavedAt: string | null;
  completedSteps: number[];
}

export interface FieldError {
  field: string;
  message: string;
}
