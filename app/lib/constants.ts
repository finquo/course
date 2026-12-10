export const WHATSAPP_NUMBER = "919745001121";

export type Course = {
  id: string;
  level: number;
  grades: number[];
  gradeLabel: string;
  color: string;
  on: string;
  title: string;
  blurb: string;
  teacher: string;
  initials: string;
  bio: string;
  outcomes: string[];
  modules: string[];
};

export const COURSES: Course[] = [
  {
    id: "l1",
    level: 1,
    grades: [4, 5, 6],
    gradeLabel: "Grade 4 to 6",
    color: "var(--l1)",
    on: "var(--ink)",
    title: "Money Basics",
    blurb: "Where money comes from, how to save it and how to spend it wisely.",
    teacher: "Mazina Thameem P",
    initials: "MT",
    bio: "Master's in Educational Psychology, specialising in play-based and alternate education and learning experience design.",
    outcomes: [
      "Tell needs from wants before buying",
      "Save up for a goal and make a simple budget",
      "Understand banks and digital money",
      "Stay safe with OTPs, PINs and scams",
    ],
    modules: [
      "The Story of Money",
      "Where Money Comes From",
      "Needs and Wants",
      "Saving Smart",
      "Making a Simple Budget",
      "Smart Shopping",
      "Banks and How They Work",
      "Digital Money",
      "Staying Safe with Money",
      "Grow, Share and Plan",
    ],
  },
  {
    id: "l2",
    level: 2,
    grades: [7, 8, 9],
    gradeLabel: "Grade 7 to 9",
    color: "var(--l2)",
    on: "#fff",
    title: "Money Skills",
    blurb: "Inflation, budgeting, banking and the first steps into investing.",
    teacher: "Lakshmi Priya P",
    initials: "LP",
    bio: "BBA LL.B. and Diploma in GST, with 2.5+ years of experience in education, marketing, sales and operations.",
    outcomes: [
      "Explain inflation and compounding",
      "Track money with a personal budget",
      "Know their rights as a consumer",
      "Understand credit, borrowing and investing risk",
    ],
    modules: [
      "Money, Value and Inflation",
      "Needs, Wants and Smart Choices",
      "Earning, Careers and Upskilling",
      "Budgeting and Personal Accounting",
      "Saving and Goals",
      "Banking, Interest and Compounding",
      "Smart Spending and Consumer Rights",
      "Digital Money, Credit and Borrowing",
      "Investing Basics and Risk",
      "Protect and Plan",
    ],
  },
  {
    id: "l3",
    level: 3,
    grades: [10, 11, 12],
    gradeLabel: "Grade 10 to 12",
    color: "var(--l3)",
    on: "#fff",
    title: "Real-World Money",
    blurb: "Real rules, real documents and real numbers, before they turn 18.",
    teacher: "Malavika P S",
    initials: "MP",
    bio: "MA in Rural Development and Governance (TISS), with 3+ years in education, learner engagement and programme coordination.",
    outcomes: [
      "Read a salary slip, taxes and net worth",
      "Use bank accounts and payments safely at 18",
      "Understand loans and credit scores",
      "Start with mutual funds, insurance and a 5-year plan",
    ],
    modules: [
      "Money, the Economy and You",
      "Careers, Upskilling and Your First Salary",
      "Taxes: Where Your Money Goes",
      "Budgeting, Personal Accounting and Net Worth",
      "Banking at 18: Accounts, Payments and Safety",
      "Credit, Loans and Your Credit Score",
      "Investing I: Building Blocks",
      "Investing II: Markets, Mutual Funds and Money Behaviour",
      "Insurance and Protecting What You Build",
      "Business Basics and My 5-Year Plan",
    ],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Finquo Junior is a great initiative, and I honestly couldn't find any negatives in the program.",
    name: "Parent of Nishan KP",
    detail: "Grade 10",
    place: "",
    stars: 5,
    photo: "",
  },
];

export const INCLUDED = [
  { icon: "i-book", text: "10 modules" },
  { icon: "i-video", text: "3 to 4 hours of video (50+ lessons)" },
  { icon: "i-quiz", text: "A quiz after every module" },
  { icon: "i-report", text: "Parent report after each module" },
  { icon: "i-cert", text: "Certificate of completion" },
  { icon: "i-cal", text: "2 years of access" },
  { icon: "i-users", text: "Brothers and sisters can share it" },
  { icon: "i-device", text: "Phone, tablet or laptop" },
];

export const PRICE = 11950;
export const PRICE_WAS = 14870;
export const GST_NOTE = "incl. GST";
export const DISCOUNT_LABEL = "60% off";
export const BUNDLE_OFF = 0.1;

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function enrolLink(course: Course, lang: string) {
  return waLink(
    `Hi Finquo Junior! I'd like to enrol my child in Financial Literacy Level ${course.level} (${course.gradeLabel}) in ${lang} at the offer price of ₹11,950 incl. GST.`,
  );
}

export function bundleLink(levels: number[]) {
  const text = levels.map((l) => `Level ${l}`).join(" + ");
  return waLink(
    `Hi Finquo Junior! I'd like to enrol in the ${text} bundle (10% off) at the offer price.`,
  );
}
