"use client";

interface ErrorSummaryProps {
  errors: Record<string, string>;
}

const FIELD_DISPLAY_NAMES: Record<string, string> = {
  idNumber: "תעודת זהות",
  policyNumber: "מספר פוליסה",
  firstName: "שם פרטי",
  lastName: "שם משפחה",
  phone: "טלפון נייד",
  email: "דואר אלקטרוני",
  birthDate: "תאריך לידה",
  vehicleInvolved: "מעורבות רכב",
  accidentDate: "תאריך האירוע",
  accidentTime: "שעת האירוע",
  accidentAddress: "כתובת האירוע",
  policeInvolved: "מעורבות משטרה",
  accidentType: "סוג התאונה",
  naturalDamage: "נזק טבע",
  injuries: "נפגעי גוף",
  otherVehicles: "רכבים מעורבים",
  description: "תיאור האירוע",
  damagedAreas: "אזורי נזק",
  thirdParties: "פרטי צד ג׳",
  repairPath: "מסלול תיקון",
  driverIsInsured: "זהות הנהג",
  bankFirstName: "שם פרטי (בנק)",
  bankLastName: "שם משפחה (בנק)",
  bankIdNumber: "ת.ז. (בנק)",
  bankName: "שם הבנק",
  branchNumber: "מספר סניף",
  accountNumber: "מספר חשבון",
  declarationAccepted: "הצהרה",
  signature: "חתימה",
};

function getDisplayName(field: string): string {
  if (FIELD_DISPLAY_NAMES[field]) return FIELD_DISPLAY_NAMES[field];
  // Handle nested fields like thirdParties.0.firstName
  if (field.startsWith("thirdParties.")) return "פרטי צד ג׳";
  if (field.startsWith("driver.")) return "פרטי נהג";
  return field;
}

export default function ErrorSummary({ errors }: ErrorSummaryProps) {
  const errorEntries = Object.entries(errors);
  if (errorEntries.length === 0) return null;

  return (
    <div
      id="error-summary"
      role="alert"
      aria-live="assertive"
      className="bg-error-light border border-error/20 rounded-xl p-4 mb-6"
    >
      <h4 className="text-sm font-semibold text-error mb-2">
        יש {errorEntries.length} שדות שדורשים תיקון:
      </h4>
      <ul className="flex flex-col gap-1">
        {errorEntries.map(([field, message]) => (
          <li key={field}>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById(`field-${field}`);
                if (el) {
                  el.scrollIntoView({ behavior: "smooth", block: "center" });
                  const input = el.querySelector("input, select, textarea");
                  if (input) (input as HTMLElement).focus();
                }
              }}
              className="text-sm text-error hover:text-error/70 underline text-start cursor-pointer"
            >
              {getDisplayName(field)}: {message}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
