export const heroStats = [
  {
    value: "250:1",
    counter: { target: 250, decimals: 0, prefix: "", suffix: ":1" },
    label: ["Energy to read a byte", "vs. compute on it"],
  },
  {
    value: "7.5×",
    counter: { target: 7.5, decimals: 1, prefix: "", suffix: "×" },
    label: ["Less attention memory", "traffic, no retraining"],
  },
  {
    value: "<5%",
    counter: { target: 5, decimals: 0, prefix: "<", suffix: "%" },
    label: ["Accuracy delta from", "the dense baseline"],
  },
  {
    value: "100×",
    counter: { target: 100, decimals: 0, prefix: "", suffix: "×" },
    label: ["Target intelligence", "per watt with the SPU"],
  },
];

export const chartMonths = [
  { month: "Jan", actual: 175, prev: 187 },
  { month: "Feb", actual: 158, prev: 171 },
  { month: "Mar", actual: 141, prev: 150 },
  { month: "Apr", actual: 121, prev: 129 },
  { month: "May", actual: 100, prev: 108 },
  { month: "Jun", actual: 87, prev: 92 },
  { month: "Jul", actual: 79, prev: 87 },
  { month: "Aug", actual: 83, prev: 96 },
  { month: "Sep", actual: 108, prev: 116 },
  { month: "Oct", actual: 129, prev: 141 },
  { month: "Nov", actual: 162, prev: 175 },
  { month: "Dec", actual: 187, prev: 200 },
];

export const roadmapTiers = [
  {
    era: "Today",
    image: "/images/chip-today.png",
    title: "SANTA + Gallop SDK",
    detail: "Algorithm validated · FPGA prototype underway",
    multiplier: "7.5×",
  },
  {
    era: "2027",
    image: "/images/chip-2027.png",
    title: "2D multi-chip SPU",
    detail: "28 nm · custom memory hierarchy",
    multiplier: "15×",
  },
  {
    era: "2029+",
    image: "/images/chip-2029.png",
    title: "3D-stacked SPU",
    detail: "Near-memory compute · datacenter",
    multiplier: "100×",
  },
];

export type TeamMember = {
  badge: "Founding team" | "Co-Founder" | "Advisors" | "Research Interns";
  badgeTint: "blue" | "gray";
  role?: string;
  name: string;
  detail: string;
  note?: string;
  fullBio?: boolean;
  image: string;
  /** how the portrait sits inside the 240px-tall window */
  fit: "light" | "dark";
  imageClass: string;
};

export const teamColumns: TeamMember[][] = [
  [
    {
      badge: "Founding team", badgeTint: "blue", role: "Algorithm / Kernel",
      name: "Shuvro Chowdhury", detail: "Ph.D., UC Santa Barbara",
      image: "/images/team-a.png", fit: "light", imageClass: "h-[214px] w-[288px] top-[26px]",
    },
    {
      badge: "Founding team", badgeTint: "blue", role: "Algorithm / Kernel",
      name: "Kemal Selçuk", detail: "Ph.D., UC Santa Barbara",
      image: "/images/team-b.png", fit: "light", imageClass: "h-[294px] w-[353px] top-[34px]",
    },
    {
      badge: "Research Interns", badgeTint: "gray", role: "Hardware / FPGA",
      name: "Kevin Callahan-Coray", detail: "UC Santa Barbara",
      image: "/images/team-c.png", fit: "dark", imageClass: "h-[328px] w-[219px] top-[-13px]",
    },
    {
      badge: "Research Interns", badgeTint: "gray", role: "Hardware / FPGA",
      name: "Tong Wu", detail: "Ph.D. student",
      image: "/images/team-b.png", fit: "dark", imageClass: "h-[305px] w-[367px] top-[22px]",
    },
  ],
  [
    {
      badge: "Co-Founder", badgeTint: "blue",
      name: "Tathagata Srimani", detail: "Co-founder & Research Scientist · Assistant Professor, CMU",
      fullBio: true,
      image: "/images/team-d.png", fit: "light", imageClass: "h-[219px] w-[263px] top-[22px]",
    },
    {
      badge: "Founding team", badgeTint: "blue", role: "Algorithm / Kernel",
      name: "Corentin Delacour", detail: "Ph.D., Univ. of Montpellier",
      image: "/images/team-b.png", fit: "light", imageClass: "h-[294px] w-[352px] top-[34px]",
    },
    {
      badge: "Advisors", badgeTint: "gray", role: "Advisor",
      name: "Suk Hwan Lim", detail: "ex-Google",
      note: "Former Corporate EVP, Samsung Semiconductor",
      image: "/images/team-c.png", fit: "dark", imageClass: "h-[328px] w-[219px] top-[-13px]",
    },
  ],
  [
    {
      badge: "Co-Founder", badgeTint: "blue",
      name: "Kerem Y. Çamsarı", detail: "Co-founder & CEO · Professor, UCSB",
      fullBio: true,
      image: "/images/team-c.png", fit: "light", imageClass: "h-[305px] w-[204px] top-0",
    },
    {
      badge: "Founding team", badgeTint: "blue", role: "Silicon Architecture",
      name: "Kartik Prabhu", detail: "Ph.D., Stanford",
      note: "ex-Meta · lead author, MINOTAUR — the 8-chip transformer in silicon",
      image: "/images/team-c.png", fit: "light", imageClass: "h-[315px] w-[210px] top-0",
    },
    {
      badge: "Advisors", badgeTint: "gray", role: "Advisor",
      name: "Subhasish Mitra", detail: "Stanford",
      note: "Professor of EE & Computer Science · Robust Systems Group",
      image: "/images/team-b.png", fit: "dark", imageClass: "h-[305px] w-[367px] top-[22px]",
    },
  ],
  [
    {
      badge: "Founding team", badgeTint: "blue", role: "Algorithm / Kernel",
      name: "Nihal Sanjay Singh", detail: "Ph.D., UC Santa Barbara",
      image: "/images/team-c.png", fit: "light", imageClass: "h-[326px] w-[218px] top-0",
    },
    {
      badge: "Founding team", badgeTint: "blue", role: "Silicon Architecture",
      name: "Kartik Prabhu", detail: "Ph.D., Stanford",
      note: "ex-Meta · lead author, MINOTAUR — the 8-chip transformer in silicon",
      image: "/images/team-c.png", fit: "light", imageClass: "h-[315px] w-[210px] top-0",
    },
    {
      badge: "Research Interns", badgeTint: "gray", role: "Hardware / FPGA",
      name: "Amrith Lotlikar", detail: "Stanford",
      image: "/images/team-d.png", fit: "dark", imageClass: "h-[240px] w-[289px] top-0",
    },
    {
      badge: "Research Interns", badgeTint: "gray", role: "Hardware / FPGA",
      name: "Amrith Lotlikar", detail: "Stanford",
      image: "/images/team-c.png", fit: "dark", imageClass: "h-[328px] w-[219px] top-[-13px]",
    },
  ],
];

export const backers = [
  {
    eyebrow: "Lead community",
    name: "South Park Commons",
    photo: "/images/backer-spc.jpg",
    logo: "/images/logo-spc.svg",
    logoClass: "h-[155px] w-[383px]",
    blurb: [
      "The community and fund for people building at the frontier —",
      "backing technical founders from the earliest, pre-idea stage.",
    ],
    glow: "left-[calc(50%+218.5px)] top-[-249px]",
  },
  {
    eyebrow: "Venture",
    name: "Moxxie Ventures",
    photo: "/images/backer-moxxie.jpg",
    logo: "/images/logo-moxxie.svg",
    logoClass: "h-[134px] w-[327px]",
    blurb: [
      "An early-stage fund investing in founders building",
      "technology that makes the future work better.",
    ],
    glow: "left-[calc(50%-240.5px)] top-[-239px]",
  },
];

export const faqItems = [
  {
    question: "Pretium et risus iaculis sapien. Id rhoncus varius integer",
    answer:
      "Lorem ipsum dolor sit amet consectetur. Pretium et risus iaculis sapien. Id rhoncus varius integer ac iaculis. Dignissim neque at tincidunt risus diam libero nunc. Enim non egestas tempus rutrum ipsum. Magna odio tristique eu tincidunt risus in. Pellentesque gravida diam odio sed hendrerit neque. Sapien tincidunt augue facilisis viverra tellus phasellus. Risus euismod suscipit pellentesque at. Donec platea fusce fringilla dictum tincidunt. Convallis in sed nullam et in semper morbi. Morbi eget mauris vulputate lacinia diam eu amet. Elementum pellentesque vel risus mauris natoque etiam neque.",
  },
  {
    question: "Pretium et risus iaculis sapien. Id rhoncus varius integer",
    answer:
      "Lorem ipsum dolor sit amet consectetur. Pretium et risus iaculis sapien. Id rhoncus varius integer ac iaculis. Dignissim neque at tincidunt risus diam libero nunc.",
  },
  {
    question: "Pretium et risus iaculis sapien. Id rhoncus varius integer",
    answer:
      "Lorem ipsum dolor sit amet consectetur. Pretium et risus iaculis sapien. Id rhoncus varius integer ac iaculis. Dignissim neque at tincidunt risus diam libero nunc.",
  },
  {
    question: "Pretium et risus iaculis sapien. Id rhoncus varius integer",
    answer:
      "Lorem ipsum dolor sit amet consectetur. Pretium et risus iaculis sapien. Id rhoncus varius integer ac iaculis. Dignissim neque at tincidunt risus diam libero nunc.",
  },
  {
    question: "Pretium et risus iaculis sapien. Id rhoncus varius integer",
    answer:
      "Lorem ipsum dolor sit amet consectetur. Pretium et risus iaculis sapien. Id rhoncus varius integer ac iaculis. Dignissim neque at tincidunt risus diam libero nunc.",
  },
  {
    question: "Pretium et risus iaculis sapien. Id rhoncus varius integer",
    answer:
      "Lorem ipsum dolor sit amet consectetur. Pretium et risus iaculis sapien. Id rhoncus varius integer ac iaculis. Dignissim neque at tincidunt risus diam libero nunc.",
  },
];
