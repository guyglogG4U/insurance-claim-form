export const STEP_TITLES: Record<number, string> = {
  1: "זיהוי והתחלה",
  2: "פרטי האירוע",
  3: "נזק, צד ג׳ ובנק",
  4: "הצהרה ושליחה",
};

export const PROGRESS_STAGES = [
  { label: "פרטים אישיים", screens: [1] },
  { label: "פרטי האירוע", screens: [2] },
  { label: "נזקים ואישורים", screens: [3, 4] },
];

export const LABELS = {
  appTitle: "הגשת תביעה",
  appSubtitle: "ביטוח רכב",

  // Screen 1
  idNumber: "תעודת זהות",
  policyNumber: "מספר פוליסה",
  firstName: "שם פרטי",
  lastName: "שם משפחה",
  phone: "טלפון נייד",
  email: "דואר אלקטרוני",
  birthDate: "תאריך לידה",
  vehicleInvolved: "האם הרכב המבוטח מעורב בתאונה?",

  // Screen 2
  accidentDate: "תאריך האירוע",
  accidentTime: "שעת האירוע",
  accidentTimeHH: "שעה",
  accidentTimeMM: "דקות",
  accidentAddress: "כתובת מקום האירוע",
  policeInvolved: "האם המשטרה הוזמנה למקום?",
  accidentType: "סוג התאונה",
  accidentTypeDriving: "תאונת נסיעה",
  accidentTypeParking: "תאונת חנייה",
  naturalDamage: "האם מדובר בנזק טבע?",
  injuries: "האם היו נפגעי גוף?",
  otherVehicles: "רכבים מעורבים",
  otherVehiclesOwn: "הרכב שלי בלבד",
  otherVehiclesOther: "רכב נוסף מעורב",
  description: "תיאור האירוע",
  descriptionHelp: "תאר/י את נסיבות התאונה בפירוט ככל האפשר",

  // Screen 3
  damageSection: "סימון אזורי נזק",
  damageInstruction: "לחצו על האזורים הפגועים ברכב",
  damagePhotos: "תמונות הנזק",
  damagePhotosHelp: "מומלץ להעלות 2-3 תמונות לזירוז הטיפול",

  thirdPartySection: "פרטי צד ג׳",
  thirdPartyFirst: "שם פרטי",
  thirdPartyLast: "שם משפחה",
  thirdPartyPlate: "מספר רישוי",
  thirdPartyLicense: "מספר רישיון נהיגה",
  thirdPartyDamage: "תיאור הנזק ברכב צד ג׳",
  addThirdParty: "הוספת צד ג׳ נוסף",
  removeThirdParty: "הסר",
  thirdPartyAuthText:
    "אני מאשר/ת לאיילון לפצות תובע צד ג׳ בגין תאונה, בכפוף לבדיקתה (על פי סעיף 68 לחוק חוזה הביטוח). ידוע לי שאחויב בהשתתפות עצמית בגין הנזק שנגרם לצד ג׳.",

  repairSection: "בחירת מוסך ושמאי",
  repairPath: "סוג הטיפול במוסך",
  repairPathUndecided: "לא הוחלט",
  repairPathInsurer: "מוסך הסדר",
  repairPathPrivate: "מוסך פרטי",
  repairBenefits: "לידיעתך, בחירה באחד ממוסכי ההסדר מעניקה לך:",
  repairBenefit1: "השתתפות מלאה בעלויות התיקון ע״י איילון",
  repairBenefit2: "השתתפות עצמית מופחתת",
  repairBenefit3: "רכב חלופי",
  repairBenefit4: "שירות במוסך איכותי ומורשה",
  repairBenefit5: "אחריות לפחות לשנה על התיקון",

  assessorSection: "בחירת שמאי",
  assessorType: "בחירת סוג שמאי",
  assessorInAgreement: "שמאי בהסדר",
  assessorNotInAgreement: "שמאי שלא בהסדר",

  driverIsInsured: "הנהג הינו בעל הפוליסה",
  driverSection: "פרטי הנהג",
  driverConsent:
    "הסכמת הנהג לבדוק את פרטי רישיון הנהיגה במסוף משרד הרישוי והסכמת בעל הפוליסה/רכב לבדוק פרטי הרכב",

  bankSection: "פרטי חשבון בנק",
  bankFirstName: "שם פרטי",
  bankLastName: "שם משפחה",
  bankIdNumber: "תעודת זהות",
  bankName: "שם הבנק",
  branchNumber: "מספר סניף",
  accountNumber: "מספר חשבון",
  bankProofLabel: "צילום של צ׳ק (או אישור ניהול חשבון)",
  bankProofHelp: "צירוף הקובץ בזמן הגשת התביעה יעזור לנו לטפל בתביעה שלך מהר יותר",

  documentsSection: "תמונות מהתאונה",
  documentsHelp: "צילום מקום האירוע והנזק יעזרו לטיפול בתביעה",
  documentsOptional:
    "אפשר לשלוח את התביעה גם בלי כל המסמכים. ייתכן עיכוב בטיפול.",

  // Screen 4
  declarationTitle: "הצהרה ושליחה",
  declarationText:
    "אני מצהיר/ה בזאת כי כל הפרטים שמסרתי לעיל הינם נכונים ומלאים ככל הידוע לי. ידוע לי כי מסירת פרטים כוזבים מהווה עבירה פלילית על פי חוק חוזה הביטוח, ועלולה לגרום לדחיית התביעה.",
  declarationAccept: "אני מאשר/ת שכל הפרטים נכונים ומלאים",
  signatureLabel: "חתימה",
  signaturePlaceholder: "חתמ/י כאן",
  clearSignature: "נקה חתימה",

  // Navigation
  next: "הבא",
  back: "הקודם",
  submit: "שלח תביעה",
  jumpToField: "עבור לשדה",

  // Feedback
  autoSaved: "נשמר אוטומטית",
  greatProgress: "מצוין, ממשיכים!",
  almostDone: "כמעט סיימנו!",
  step1Encouragement: "נתחיל — זה ייקח פחות מ-4 דקות",
  step2Encouragement: "מצוין! עכשיו נמלא את פרטי האירוע",
  step3Encouragement: "כמעט שם — נזק, מסמכים וחתימה",
  step4Encouragement: "שלב אחרון — הצהרה ושליחה",

  // Start page
  startTitle: "הגשת תביעת רכב",
  startSubtitle: "פותחים תביעה ב-4 דקות, בלי ניירת",
  startInfo: "נשמור את ההתקדמות אוטומטית. אפשר לעצור ולחזור בכל רגע.",
  startButton: "התחל תביעה חדשה",
  resumeTitle: "יש לך תביעה שלא הושלמה",
  resumeButton: "המשך מאיפה שעצרת",
  resumeNewButton: "התחל מחדש",

  // Done page
  doneTitle: "התביעה נשלחה בהצלחה!",
  doneClaimNumber: "מספר תביעה",
  doneMessage: "נציג ייצור איתך קשר תוך 2 ימי עסקים.",
  doneNextSteps: "מה עכשיו?",
  doneStep1: "תקבל/י אישור במייל עם סיכום התביעה",
  doneStep2: "אפשר להעלות מסמכים נוספים דרך הקישור שיישלח",
  doneStep3: "שמאי ייצור קשר לתיאום בדיקה",
  doneNewClaim: "הגשת תביעה נוספת",
} as const;

export const VALIDATION_MESSAGES = {
  required: "שדה חובה",
  invalidId: "מספר ת.ז. לא תקין",
  invalidEmail: "כתובת דואר אלקטרוני לא תקינה",
  invalidPhone: "מספר טלפון לא תקין",
  invalidDate: "תאריך לא תקין",
  signatureRequired: "נדרשת חתימה",
  declarationRequired: "יש לאשר את ההצהרה",
  selectDamageArea: "יש לסמן לפחות אזור נזק אחד",
  descriptionTooShort: "יש לתאר את האירוע ב-20 תווים לפחות",
} as const;

export const CAR_AREAS = [
  { id: "front_bumper", label: "פגוש קדמי" },
  { id: "hood", label: "מכסה מנוע" },
  { id: "windshield", label: "שמשה קדמית" },
  { id: "roof", label: "גג" },
  { id: "rear_window", label: "שמשה אחורית" },
  { id: "trunk", label: "תא מטען" },
  { id: "rear_bumper", label: "פגוש אחורי" },
  { id: "front_left_fender", label: "כנף קדמית שמאל" },
  { id: "front_right_fender", label: "כנף קדמית ימין" },
  { id: "left_front_door", label: "דלת קדמית שמאל" },
  { id: "right_front_door", label: "דלת קדמית ימין" },
  { id: "left_rear_door", label: "דלת אחורית שמאל" },
  { id: "right_rear_door", label: "דלת אחורית ימין" },
  { id: "rear_left_fender", label: "כנף אחורית שמאל" },
  { id: "rear_right_fender", label: "כנף אחורית ימין" },
  { id: "left_mirror", label: "מראה שמאל" },
  { id: "right_mirror", label: "מראה ימין" },
] as const;

export const ISRAELI_BANKS = [
  { code: "12", name: "בנק הפועלים בע\"מ" },
  { code: "11", name: "בנק דיסקונט לישראל בע\"מ" },
  { code: "10", name: "בנק לאומי לישראל בע\"מ" },
  { code: "20", name: "בנק מזרחי טפחות בע\"מ" },
  { code: "31", name: "הבנק הבינלאומי הראשון לישראל בע\"מ" },
  { code: "14", name: "בנק אוצר החייל בע\"מ" },
  { code: "17", name: "בנק מרכנתיל דיסקונט בע\"מ" },
  { code: "09", name: "בנק הדואר" },
  { code: "46", name: "בנק מסד בע\"מ" },
  { code: "54", name: "בנק ירושלים בע\"מ" },
  { code: "26", name: "יובנק בע\"מ" },
] as const;

export const HOURS = Array.from({ length: 24 }, (_, i) =>
  String(i).padStart(2, "0")
);

export const MINUTES = Array.from({ length: 12 }, (_, i) =>
  String(i * 5).padStart(2, "0")
);
