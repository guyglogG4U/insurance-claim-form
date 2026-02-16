import { NextRequest, NextResponse } from "next/server";
import type { ClaimFormData } from "@/lib/types";
import { checkRateLimit } from "@/lib/rateLimit";

const AIRTABLE_API_KEY = process.env.AIRTABLE_API_KEY!;
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID!;
const AIRTABLE_TABLE_ID = process.env.AIRTABLE_TABLE_ID!;
const AIRTABLE_DOCS_FIELD_ID = "fldhDRJrkGqBjOCtW"; // מסמכים field

// ─── Translators ───

function yesNoHe(val: string): string | undefined {
  if (val === "yes") return "כן";
  if (val === "no") return "לא";
  return undefined;
}

function accidentTypeHe(val: string): string | undefined {
  if (val === "driving") return "תאונת דרכים";
  if (val === "parking") return "תאונת חניה";
  return undefined;
}

function otherVehiclesHe(val: string): string | undefined {
  if (val === "own") return "רכב עצמי בלבד";
  if (val === "other") return "רכב אחר";
  return undefined;
}

function repairPathHe(val: string): string | undefined {
  if (val === "insurer_garage") return "מוסך חברת ביטוח";
  if (val === "private_garage") return "מוסך פרטי";
  if (val === "undecided") return "טרם החלטתי";
  return undefined;
}

function assessorTypeHe(val: string): string | undefined {
  if (val === "in_agreement") return "שמאי מוסכם";
  if (val === "not_in_agreement") return "שמאי לא מוסכם";
  return undefined;
}

// ─── Airtable helpers ───

const CAR_AREA_LABELS: Record<string, string> = {
  front_bumper: "פגוש קדמי",
  hood: "מכסה מנוע",
  windshield: "שמשה קדמית",
  roof: "גג",
  rear_window: "שמשה אחורית",
  trunk: "תא מטען",
  rear_bumper: "פגוש אחורי",
  front_left_fender: "כנף קדמית שמאל",
  front_right_fender: "כנף קדמית ימין",
  left_front_door: "דלת קדמית שמאל",
  right_front_door: "דלת קדמית ימין",
  left_rear_door: "דלת אחורית שמאל",
  right_rear_door: "דלת אחורית ימין",
  rear_left_fender: "כנף אחורית שמאל",
  rear_right_fender: "כנף אחורית ימין",
  left_mirror: "מראה שמאל",
  right_mirror: "מראה ימין",
};

async function queryAirtable(filterFormula: string) {
  const url = new URL(
    `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_ID}`
  );
  url.searchParams.set("filterByFormula", filterFormula);
  url.searchParams.set("maxRecords", "1");

  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${AIRTABLE_API_KEY}` },
  });

  if (!res.ok) return null;
  const data = await res.json();
  return data.records?.[0] || null;
}

async function uploadAttachment(
  recordId: string,
  base64Data: string,
  filename: string,
  contentType: string
): Promise<boolean> {
  // Strip data URL prefix if present
  const base64Clean = base64Data.includes(",")
    ? base64Data.split(",")[1]
    : base64Data;

  try {
    const res = await fetch(
      `https://content.airtable.com/v0/${AIRTABLE_BASE_ID}/${recordId}/cells/${AIRTABLE_DOCS_FIELD_ID}/uploadAttachment`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${AIRTABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contentType,
          file: base64Clean,
          filename,
        }),
      }
    );
    return res.ok;
  } catch (err) {
    console.error(`Upload failed for ${filename}:`, err);
    return false;
  }
}

function detectContentType(dataUrl: string): string {
  if (dataUrl.startsWith("data:image/png")) return "image/png";
  if (dataUrl.startsWith("data:image/jpeg")) return "image/jpeg";
  if (dataUrl.startsWith("data:image/webp")) return "image/webp";
  if (dataUrl.startsWith("data:application/pdf")) return "application/pdf";
  return "image/jpeg"; // default
}

// ─── Build fields ───

function buildAirtableFields(
  data: ClaimFormData,
  submissionKey: string | null
) {
  const claimId = `CLM-${Date.now().toString(36).toUpperCase()}`;

  const damagedAreasText = data.damagedAreas
    .map((id) => CAR_AREA_LABELS[id] || id)
    .join(", ");

  const thirdPartyText = data.thirdParties
    .map(
      (tp, i) =>
        `צד ג׳ ${i + 1}:\nשם: ${tp.firstName} ${tp.lastName}\nלוחית: ${tp.plateNumber}\nרישיון: ${tp.licenseNumber}\nתיאור נזק: ${tp.damageDescription}`
    )
    .join("\n\n");

  let driverText = "";
  if (!data.driverIsInsured && data.driver) {
    driverText = `שם: ${data.driver.firstName} ${data.driver.lastName}\nת.ז.: ${data.driver.idNumber}\nתאריך לידה: ${data.driver.birthDate}\nטלפון: ${data.driver.phone}`;
  }

  const fields: Record<string, unknown> = {
    "מזהה תביעה": claimId,
    "סטטוס תביעה": "Open",
  };

  // Idempotency key
  if (submissionKey) fields["מפתח הגשה"] = submissionKey;

  // Screen 1
  if (data.idNumber) fields["ת.ז."] = data.idNumber;
  if (data.policyNumber) fields["מספר פוליסה"] = data.policyNumber;
  if (data.firstName) fields["שם פרטי"] = data.firstName;
  if (data.lastName) fields["שם משפחה"] = data.lastName;
  if (data.phone) fields["טלפון"] = data.phone;
  if (data.email) fields["אימייל"] = data.email;
  if (data.birthDate) fields["תאריך לידה"] = data.birthDate;
  if (data.vehicleInvolved)
    fields["רכב מעורב"] = yesNoHe(data.vehicleInvolved);

  // Screen 2
  if (data.accidentDate) fields["תאריך תביעה"] = data.accidentDate;
  if (data.accidentTimeHH && data.accidentTimeMM)
    fields["שעת תאונה"] = `${data.accidentTimeHH}:${data.accidentTimeMM}`;
  if (data.accidentAddress) fields["כתובת תאונה"] = data.accidentAddress;
  if (data.policeInvolved)
    fields["משטרה מעורבת"] = yesNoHe(data.policeInvolved);
  if (data.accidentType)
    fields["סוג תאונה"] = accidentTypeHe(data.accidentType);
  if (data.naturalDamage) fields["נזק טבע"] = yesNoHe(data.naturalDamage);
  if (data.injuries) fields["נפגעים"] = yesNoHe(data.injuries);
  if (data.otherVehicles)
    fields["רכבים מעורבים"] = otherVehiclesHe(data.otherVehicles);
  if (data.description) fields["תיאור"] = data.description;

  // Screen 3
  if (damagedAreasText) fields["איזורי נזק"] = damagedAreasText;
  if (data.repairPath) fields["מסלול תיקון"] = repairPathHe(data.repairPath);
  if (data.assessorType)
    fields["סוג שמאי"] = assessorTypeHe(data.assessorType);
  fields["נהג = מבוטח"] = data.driverIsInsured ? "כן" : "לא";
  if (driverText) fields["פרטי נהג"] = driverText;
  if (thirdPartyText) fields["פרטי צד ג"] = thirdPartyText;

  // Bank details
  if (data.bankName) fields["שם בנק"] = data.bankName;
  if (data.branchNumber) fields["סניף"] = data.branchNumber;
  if (data.accountNumber) fields["מספר חשבון"] = data.accountNumber;
  if (data.bankFirstName || data.bankLastName)
    fields["שם בעל חשבון"] =
      `${data.bankFirstName} ${data.bankLastName}`.trim();
  if (data.bankIdNumber) fields["ת.ז. בעל חשבון"] = data.bankIdNumber;

  // Screen 4
  if (data.submittedAt) fields["תאריך הגשה"] = data.submittedAt;

  return { claimId, fields };
}

// ─── POST handler ───

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    const rateLimitResult = checkRateLimit(ip);
    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "rate_limit",
          message: "חרגת ממספר ההגשות המותר. נסה שוב בעוד שעה.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const formData = body as ClaimFormData;
    const submissionKey = formData.submissionKey || null;

    // ─── Layer A: Idempotency — check if this exact submission already exists ───
    if (submissionKey) {
      const existing = await queryAirtable(
        `{מפתח הגשה} = '${submissionKey}'`
      );
      if (existing) {
        return NextResponse.json({
          success: true,
          claimId: existing.fields["מזהה תביעה"],
          recordId: existing.id,
          deduplicated: true,
        });
      }
    }

    // ─── Layer B: Dedup — same person + same date ───
    if (formData.idNumber && formData.accidentDate) {
      const duplicate = await queryAirtable(
        `AND({ת.ז.} = '${formData.idNumber}', {תאריך תביעה} = '${formData.accidentDate}')`
      );
      if (duplicate) {
        return NextResponse.json(
          {
            success: false,
            error: "duplicate",
            existingClaimId: duplicate.fields["מזהה תביעה"],
            message: "כבר הוגשה תביעה עבור אירוע זה.",
          },
          { status: 409 }
        );
      }
    }

    // ─── Step 1: Create Airtable record (text only) ───
    const { claimId, fields } = buildAirtableFields(formData, submissionKey);

    const response = await fetch(
      `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_ID}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${AIRTABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          records: [{ fields }],
          typecast: true,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Airtable error:", errorData);
      return NextResponse.json(
        { success: false, error: "airtable_error" },
        { status: 500 }
      );
    }

    const result = await response.json();
    const recordId = result.records?.[0]?.id;

    // ─── Step 2: Upload attachments ───
    let uploadedCount = 0;
    let failedCount = 0;
    const totalFiles = countFiles(formData);

    if (recordId && totalFiles > 0) {
      // Upload damage photos
      for (let i = 0; i < formData.damagePhotos.length; i++) {
        const photo = formData.damagePhotos[i];
        if (!photo) continue;
        const ct = detectContentType(photo);
        const ext = ct.split("/")[1] || "jpg";
        const ok = await uploadAttachment(
          recordId,
          photo,
          `damage-photo-${i + 1}.${ext}`,
          ct
        );
        if (ok) uploadedCount++;
        else failedCount++;
      }

      // Upload signature
      if (formData.signature) {
        const ok = await uploadAttachment(
          recordId,
          formData.signature,
          "signature.png",
          "image/png"
        );
        if (ok) uploadedCount++;
        else failedCount++;
      }

      // Upload bank proof
      if (formData.bankProofFile) {
        const ct = detectContentType(formData.bankProofFile);
        const ext = ct.split("/")[1] || "jpg";
        const ok = await uploadAttachment(
          recordId,
          formData.bankProofFile,
          `bank-proof.${ext}`,
          ct
        );
        if (ok) uploadedCount++;
        else failedCount++;
      }

      // Upload documents
      for (const doc of formData.documents) {
        if (!doc.dataUrl) continue;
        const ct = detectContentType(doc.dataUrl);
        const ok = await uploadAttachment(
          recordId,
          doc.dataUrl,
          doc.fileName || `document.${ct.split("/")[1]}`,
          ct
        );
        if (ok) uploadedCount++;
        else failedCount++;
      }
    }

    return NextResponse.json({
      success: true,
      claimId,
      recordId,
      attachments: {
        total: totalFiles,
        uploaded: uploadedCount,
        failed: failedCount,
      },
    });
  } catch (error) {
    console.error("Submit claim error:", error);
    return NextResponse.json(
      { success: false, error: "internal_error" },
      { status: 500 }
    );
  }
}

function countFiles(data: ClaimFormData): number {
  let count = 0;
  count += data.damagePhotos.filter(Boolean).length;
  if (data.signature) count++;
  if (data.bankProofFile) count++;
  count += data.documents.filter((d) => d.dataUrl).length;
  return count;
}
