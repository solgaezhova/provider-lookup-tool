// Fictional demo data. No real practices, providers or patients.

export type Practice = {
  coid: string;
  name: string;
  specialty: string;
  region: string;
  phone: string;
  fax: string;
  address: [string, string];
  website: string;
  hours: string;
  metrics: { lateMinutes: number; sameDay: boolean; waitList: boolean; selfPay: boolean; walkIns: boolean; ecwRegion: string };
  notice?: { text: string; contact: string };
  sites: { id: string; name: string; address: string; phone: string; hours: string }[];
  manager: string;
  ehrSite: string;
  insurance: string[];
};

export type Provider = {
  npi: string;
  last: string;
  first: string;
  credential: "MD" | "DO" | "NP" | "PA" | "APRN";
  specialty: string;
  category: string;
  accepting: boolean;
  active: boolean;
  gender: "Male" | "Female";
  languages: string[];
  minAge: string;
  maxAge: string;
  hospital: string;
  siteIds: string[];
  practice: string; // coid
};

const p = (
  coid: string, name: string, specialty: string, region: string, phone: string, address: [string, string],
  extra: Partial<Practice> = {},
): Practice => ({
  coid, name, specialty, region, phone,
  fax: phone.replace(/\d{4}$/, (m) => String((Number(m) + 1) % 10000).padStart(4, "0")),
  address,
  website: `https://${name.toLowerCase().replace(/[^a-z]+/g, "")}.example.org`,
  hours: "Mon–Fri 8:00 AM – 5:00 PM",
  metrics: { lateMinutes: 15, sameDay: true, waitList: false, selfPay: true, walkIns: false, ecwRegion: region },
  sites: [{ id: `${coid}-01`, name: `${name} – Main`, address: `${address[0]}, ${address[1]}`, phone, hours: "Mon–Fri 8:00 AM – 5:00 PM" }],
  manager: "Jordan Reyes",
  ehrSite: `EHR-${coid.slice(-3)}`,
  insurance: ["Aetna", "BlueCross", "Cigna", "Humana", "Medicare", "UnitedHealthcare"],
  ...extra,
});

export const practices: Practice[] = [
  p("30112", "Riverbend Family Medicine", "Primary Care", "S", "555-210-4400", ["2200 Riverbend Parkway, Suite 310", "Riverton, TX 75001"], {
    notice: { text: "Walk-ins for patient emergencies only. Send a telephone encounter for all refill questions, lab requests and test results. Dr. Carter is not accepting new patients at this time.", contact: "Dana Whitfield (ext. 4410)" },
    sites: [
      { id: "30112-01", name: "Riverbend – Main", address: "2200 Riverbend Parkway, Suite 310, Riverton, TX 75001", phone: "555-210-4400", hours: "Mon–Fri 8:00 AM – 5:00 PM" },
      { id: "30112-02", name: "Riverbend – Westside", address: "418 Mill Creek Road, Riverton, TX 75003", phone: "555-210-4480", hours: "Mon–Thu 9:00 AM – 4:00 PM" },
    ],
  }),
  p("30147", "Brookside Orthopedics", "Orthopedics", "N", "555-318-2290", ["1450 Brookside Drive, Suite 120", "Lakeside, TX 75010"], {
    metrics: { lateMinutes: 10, sameDay: false, waitList: true, selfPay: true, walkIns: false, ecwRegion: "N" },
    notice: { text: "New injury appointments require imaging within the last 30 days. Fax referrals to the main line.", contact: "Morgan Lee (ext. 2214)" },
  }),
  p("30155", "Lakeview Heart & Vascular", "Cardiology", "E", "555-402-7781", ["88 Lakeview Boulevard", "Fairview, TX 75020"], {
    metrics: { lateMinutes: 15, sameDay: false, waitList: true, selfPay: false, walkIns: false, ecwRegion: "E" },
  }),
  p("30163", "Broadmoor Pediatrics", "Pediatrics", "W", "555-517-0042", ["3011 Broadmoor Avenue", "Oak Grove, TX 75030"], {
    hours: "Mon–Fri 7:30 AM – 6:00 PM, Sat 9:00 AM – 12:00 PM",
    metrics: { lateMinutes: 10, sameDay: true, waitList: false, selfPay: true, walkIns: true, ecwRegion: "W" },
  }),
  p("30171", "Northgate Internal Medicine", "Internal Medicine", "N", "555-623-9150", ["700 Northgate Plaza, Suite 400", "Cedar Hill, TX 75040"]),
  p("30188", "Bayside Women's Health", "OB/GYN", "S", "555-734-6620", ["1200 Harbor View Drive", "Bayside, TX 75050"], {
    notice: { text: "Prenatal intake visits are scheduled by the nurse line only. Transfer new OB callers to extension 6630.", contact: "Priya Shah (ext. 6630)" },
  }),
  p("30194", "Cedar Hill Primary Care – Avalon", "Primary Care", "E", "555-845-3370", ["55 Avalon Way", "Cedar Hill, TX 75042"]),
  p("30202", "Summit Neurology", "Neurology", "W", "555-956-1180", ["9 Summit Ridge Court, Suite 200", "Springdale, TX 75060"], {
    metrics: { lateMinutes: 20, sameDay: false, waitList: true, selfPay: false, walkIns: false, ecwRegion: "W" },
  }),
];

type R = [string, string, Provider["credential"], string, string, boolean, Provider["gender"], string[], string, string];
const prov = (coid: string, hospital: string, rows: R[]): Provider[] =>
  rows.map(([last, first, credential, specialty, category, accepting, gender, languages, minAge, maxAge], i) => ({
    npi: `19${coid}${String(i + 1).padStart(3, "0")}`,
    last, first, credential, specialty, category, accepting, active: true, gender, languages, minAge, maxAge, hospital,
    siteIds: [`${coid}-01`], practice: coid,
  }));

export const providers: Provider[] = [
  ...prov("30112", "Riverton General Hospital", [
    ["CARTER", "ELENA M", "MD", "Primary Care", "Family Medicine", false, "Female", ["English"], "N/A", "N/A"],
    ["BROWN", "CHRISTOPHER L", "DO", "Primary Care", "Family Medicine", true, "Male", ["English"], "0", "N/A"],
    ["NGUYEN", "LINH T", "NP", "Primary Care", "Family Medicine", true, "Female", ["English", "Vietnamese"], "2", "N/A"],
    ["PATEL", "ANIKA R", "MD", "Primary Care", "Family Medicine", true, "Female", ["English", "Hindi"], "18", "N/A"],
    ["OKAFOR", "DANIEL C", "PA", "Primary Care", "Family Medicine", true, "Male", ["English"], "18", "N/A"],
  ]),
  ...prov("30147", "Lakeside Medical Center", [
    ["BROOKS", "ANTHONY J", "MD", "Orthopedics", "Sports Medicine", true, "Male", ["English"], "12", "N/A"],
    ["SORENSEN", "KARA L", "MD", "Orthopedics", "Joint Replacement", false, "Female", ["English"], "18", "N/A"],
    ["MENDEZ", "LUIS A", "PA", "Orthopedics", "Hand & Upper Extremity", true, "Male", ["English", "Spanish"], "16", "N/A"],
  ]),
  ...prov("30155", "Fairview Heart Institute", [
    ["ABERNATHY", "RUTH E", "MD", "Cardiology", "Interventional Cardiology", true, "Female", ["English"], "18", "N/A"],
    ["KHAN", "OMAR S", "MD", "Cardiology", "Electrophysiology", false, "Male", ["English", "Urdu"], "18", "N/A"],
    ["LARSON", "PRATHYUSHA", "DO", "Cardiology", "General Cardiology", true, "Female", ["English", "Telugu"], "18", "N/A"],
  ]),
  ...prov("30163", "Oak Grove Children's Hospital", [
    ["BROWNING", "MAYA K", "MD", "Pediatrics", "General Pediatrics", true, "Female", ["English"], "0", "18"],
    ["DIAZ", "ROBERTO F", "MD", "Pediatrics", "General Pediatrics", true, "Male", ["English", "Spanish"], "0", "18"],
    ["WEBER", "HANNAH J", "NP", "Pediatrics", "General Pediatrics", true, "Female", ["English", "German"], "0", "18"],
    ["CHEN", "WEI", "MD", "Pediatrics", "Adolescent Medicine", false, "Male", ["English", "Mandarin"], "10", "21"],
  ]),
  ...prov("30171", "Cedar Hill Regional", [
    ["SANDERS", "STEVEY", "APRN", "Internal Medicine", "Internal Medicine", true, "Male", ["English"], "18", "N/A"],
    ["MORRIS", "GRACE A", "MD", "Internal Medicine", "Geriatrics", true, "Female", ["English"], "50", "N/A"],
    ["ADEYEMI", "TUNDE O", "MD", "Internal Medicine", "Internal Medicine", false, "Male", ["English", "Yoruba"], "18", "N/A"],
  ]),
  ...prov("30188", "Bayside Medical Center", [
    ["ELLIS", "JORDAN P", "MD", "OB/GYN", "Obstetrics & Gynecology", true, "Female", ["English"], "12", "N/A"],
    ["ROSSI", "FRANCESCA", "DO", "OB/GYN", "Maternal-Fetal Medicine", false, "Female", ["English", "Italian"], "16", "N/A"],
    ["HALL", "SIMONE R", "NP", "OB/GYN", "Women's Health", true, "Female", ["English"], "12", "N/A"],
  ]),
  ...prov("30194", "Cedar Hill Regional", [
    ["TRAN", "KEVIN D", "MD", "Primary Care", "Internal Medicine", true, "Male", ["English", "Vietnamese"], "18", "N/A"],
    ["FOSTER", "ALYSSA M", "PA", "Primary Care", "Family Medicine", true, "Female", ["English"], "0", "N/A"],
  ]),
  ...prov("30202", "Springdale Neuroscience Center", [
    ["IVANOVA", "MARINA", "MD", "Neurology", "Headache Medicine", true, "Female", ["English", "Russian"], "18", "N/A"],
    ["GRANT", "WILLIAM T", "MD", "Neurology", "Movement Disorders", false, "Male", ["English"], "18", "N/A"],
    ["BROWER", "NATALIE S", "NP", "Neurology", "General Neurology", true, "Female", ["English"], "16", "N/A"],
  ]),
];

export const practiceByCoid = (coid: string) => practices.find((x) => x.coid === coid);
export const providerByNpi = (npi: string) => providers.find((x) => x.npi === npi);
export const providersOf = (coid: string) => providers.filter((x) => x.practice === coid);
export const fullName = (pr: Provider) => `${pr.last}, ${pr.first}`;
export const coveringFor = (pr: Provider) =>
  providersOf(pr.practice).filter((x) => x.npi !== pr.npi).slice(0, 2).map((x) => `${fullName(x)}, ${x.credential}`);

export const ccHelpLinks = [
  "PCC SharePoint Home",
  "PCC Visit Types Crosswalk",
  "PCC Global Alerts Crosswalk",
  "Provider In-Network Tool",
  "OB Wheel",
  "Knowledge Base",
];
