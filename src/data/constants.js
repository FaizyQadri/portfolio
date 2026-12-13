import {
  FaAndroid,
  FaBarcode,
  FaBell,
  FaBluetoothB,
  FaBug,
  FaCamera,
  FaChartLine,
  FaCircleCheck,
  FaCloudArrowDown,
  FaCodeBranch,
  FaCreditCard,
  FaDatabase,
  FaGaugeHigh,
  FaIndianRupeeSign,
  FaKey,
  FaLayerGroup,
  FaLocationDot,
  FaMagnifyingGlass,
  FaMobileScreen,
  FaPlug,
  FaPuzzlePiece,
  FaRobot,
  FaRotate,
  FaWandMagicSparkles,
} from "react-icons/fa6";
import {
  SiAndroidstudio,
  SiApple,
  SiAxios,
  SiClaude,
  SiCss3,
  SiFigma,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiOpencv,
  SiRazorpay,
  SiReact,
  SiReactrouter,
  SiRedux,
  SiTensorflow,
  SiTypescript,
  SiXcode,
} from "react-icons/si";
import collegeLogo from "../images/jm-patel-college.png";

export const Bio = {
  name: "Faizan Ansari",
  location: "Mumbai, India",
  title: "React Native Developer",
  roles: ["React Native Developer", "Android & iOS"],
  description:
    "I build and ship cross-platform Android and iOS apps with React Native and TypeScript. Over 4+ years I have delivered features for NPCI's BHIM UPI app and apps used by 600+ delivery partners, across ERP, warehouse management, HRMS, fintech and e-commerce.",
  github: "https://github.com/faizyqadri",
  linkedin: "https://www.linkedin.com/in/faizan-ansari-1a1796148/",
  email: "ansarifaizan846@gmail.com",
  resume: "/Faizan_Ansari_Software_Developer.pdf",
};

export const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: "4+", label: "Years of experience" },
  { value: "200M+", label: "Downloads on BHIM UPI, where I shipped features" },
  { value: "600+", label: "Delivery partners using apps I built" },
  { value: "99%+", label: "Production app uptime" },
];

export const domains = [
  "ERP",
  "Warehouse Management",
  "HRMS",
  "POS",
  "TMS",
  "Fintech & UPI",
  "E-commerce",
  "Sales Force Automation",
  "Logistics",
];

const skill = (name, icon, color) => ({ name, icon, color });

export const skills = [
  {
    title: "Mobile",
    skills: [
      skill("React Native", SiReact, "#61DAFB"),
      skill("Android", FaAndroid, "#3DDC84"),
      skill("iOS", SiApple, "#F2F3F4"),
      skill("Native Modules", FaPuzzlePiece),
      skill("Android Product Flavors", FaLayerGroup),
      skill("OTA Updates", FaCloudArrowDown),
    ],
  },
  {
    title: "Languages & Web",
    skills: [
      skill("TypeScript", SiTypescript, "#3178C6"),
      skill("JavaScript (ES6+)", SiJavascript, "#F7DF1E"),
      skill("SQL", FaDatabase),
      skill("React.js", SiReact, "#61DAFB"),
      skill("React Hooks", FaCodeBranch),
      skill("HTML5", SiHtml5, "#E34F26"),
      skill("CSS3", SiCss3, "#3C8DDE"),
    ],
  },
  {
    title: "State, Data & APIs",
    skills: [
      skill("Redux", SiRedux, "#9B7BD4"),
      skill("Zustand", FaLayerGroup),
      skill("Context API", SiReact, "#61DAFB"),
      skill("React Navigation", SiReactrouter, "#F44250"),
      skill("Axios", SiAxios, "#8B6CF0"),
      skill("REST APIs", FaPlug),
    ],
  },
  {
    title: "Device & On-Device ML",
    skills: [
      skill("Barcode / QR Scanning", FaBarcode),
      skill("VisionCamera", FaCamera),
      skill("Bluetooth Printing", FaBluetoothB, "#4C8DFF"),
      skill("Camera", FaCamera),
      skill("Honeywell Scanners", FaMobileScreen),
      skill("Geolocation", FaLocationDot, "#FF6B6B"),
      skill("TensorFlow Lite", SiTensorflow, "#FF8F00"),
      skill("OpenCV", SiOpencv, "#7C6CF2"),
      skill("On-Device Object Detection", FaMagnifyingGlass),
      skill("Image Quality Validation", FaCircleCheck),
    ],
  },
  {
    title: "Payments & Firebase",
    skills: [
      skill("Razorpay", SiRazorpay, "#3395FF"),
      skill("UPI Payments", FaIndianRupeeSign, "#3DDC84"),
      skill("Payment Gateways", FaCreditCard),
      skill("Firebase", SiFirebase, "#FFCA28"),
      skill("Push Notifications (FCM)", FaBell, "#FFCA28"),
      skill("Analytics", FaChartLine),
      skill("Crashlytics", FaBug, "#FF6B6B"),
    ],
  },
  {
    title: "Tools & Practices",
    skills: [
      skill("Git", SiGit, "#F05032"),
      skill("GitHub", SiGithub, "#F2F3F4"),
      skill("Jira", SiJira, "#4C9AFF"),
      skill("Figma", SiFigma, "#F24E1E"),
      skill("Android Studio", SiAndroidstudio, "#3DDC84"),
      skill("Xcode", SiXcode, "#147EFB"),
      skill("Flipper", FaBug),
      skill("Agile & Code Review", FaRotate),
      skill("Debugging & RCA", FaBug),
      skill("Performance Optimization", FaGaugeHigh),
      skill("Unit Testing", FaCircleCheck),
      skill("App Store Releases", FaKey),
    ],
  },
  {
    title: "AI-Augmented Development",
    skills: [
      skill("Claude", SiClaude, "#D97757"),
      skill("GitHub Copilot", SiGithubcopilot, "#F2F3F4"),
      skill("ChatGPT", FaRobot),
      skill("Prompt Engineering", FaWandMagicSparkles),
    ],
  },
];

export const experiences = [
  {
    role: "React Native Developer",
    company: "8848 Digital LLP",
    date: "Jan 2026 - Present",
    location: "Mumbai, India",
    desc: [
      "Built the Lifelong ERP app in React Native/TypeScript for 6 areas: HRMS, WMS, POS, TMS, Vendor Portal and Master Carton.",
      "Developed 5 HRMS modules, including biometric attendance, leave management and expense claims for employee self-service.",
      "Delivered 6 WMS modules: GRN, put-away, pick list, packing, cycle count and audits on Honeywell handheld scanners.",
      "Added Bluetooth label printing to 2 modules (Packing Slip, Master Carton), so staff print labels from handheld scanners.",
      "Improved scanning of long and dense barcodes with react-native-vision-camera for reliable warehouse reads.",
      "Configured 3 builds (Dev, UAT, Production) via Android product flavors, installable side by side for parallel QA and UAT.",
      "Managed production releases and hotfixes, sustaining 99%+ app uptime during peak traffic.",
    ],
    skills: [
      "React Native",
      "TypeScript",
      "Redux",
      "VisionCamera",
      "Bluetooth Printing",
      "Product Flavors",
    ],
  },
  {
    role: "Software Developer (React Native)",
    company: "Applied Cloud Computing",
    date: "Sep 2025 - Jan 2026",
    location: "Mumbai, India",
    desc: [
      "Re-architected navigation in the NPCI BHIM UPI app (200M+ downloads) with React Navigation 6+, improving navigation speed by 15%.",
      "Developed and maintained app modules and reusable components for Android and iOS.",
      "Integrated REST APIs for app-level features in React Native and TypeScript.",
      "Fixed navigation crashes on Android and iOS through root cause analysis (RCA), improving app stability.",
      "Supported production releases of BHIM UPI on Google Play and App Store, verifying fixes across Android and iOS devices.",
      "Designed a proof of concept for over-the-air (OTA) updates, so bug fixes reach users without an app store release.",
    ],
    skills: [
      "React Native",
      "TypeScript",
      "React Navigation",
      "REST APIs",
      "UPI",
      "OTA Updates",
    ],
  },
  {
    role: "Software Developer (React Native)",
    company: "Aventior Digital Pvt Ltd",
    date: "Oct 2024 - Sep 2025",
    location: "Remote",
    desc: [
      "Worked on the Berain Water apps: customer (1M+ downloads), corporate, and SFA for 600+ delivery partners.",
      "Built delivery-partner workflows for orders, deliveries and photo capture, replacing manual paper records with digital data.",
      "Reduced invalid image uploads by 30% with an OpenCV image-quality check that rejects black, white and blurred photos.",
      "Programmed a TensorFlow Lite native module for real-time, on-device object detection of bottles and cartons.",
      "Launched live location tracking with geolocation, giving supervisors real-time visibility of field staff.",
      "Added Bluetooth printing of receipts and invoices, so delivery partners hand over printed bills on the spot.",
    ],
    skills: [
      "React Native",
      "TypeScript",
      "Native Modules",
      "TensorFlow Lite",
      "OpenCV",
      "Geolocation",
    ],
  },
  {
    role: "React Native Developer",
    company: "Confidev Tech",
    date: "Jun 2023 - Jul 2024",
    location: "Mumbai, India",
    desc: [
      "Solo-developed the Sunnah Nikaah matrimony app, owning 100% of mobile development from features to app store releases.",
      "Built the full mobile UI in TypeScript with responsive layouts for all Android and iOS screen sizes.",
      "Integrated the Razorpay payment gateway for secure in-app payments.",
      "Shipped releases on 2 app stores (Google Play, Apple App Store), handling builds, signing and store submissions.",
    ],
    skills: ["React Native", "TypeScript", "Razorpay", "App Store Releases"],
  },
  {
    role: "React Native Developer",
    company: "Mypcot Infotech",
    date: "Jul 2022 - May 2023",
    location: "Mumbai, India",
    desc: [
      "Developed e-commerce shopping screens across 4 product categories (Men, Women, Kids, Accessories).",
      "Integrated REST APIs for products, user profile, cart and orders.",
      "Implemented Razorpay checkout and tested payment flows end to end.",
      "Configured Firebase Cloud Messaging push notifications for order and offer updates.",
    ],
    skills: ["React Native", "JavaScript", "Razorpay", "Firebase", "REST APIs"],
  },
];

export const education = [
  {
    school: "J M Patel College, Mumbai",
    degree: "Bachelor of Science in Information Technology (B.Sc. IT)",
    date: "2014 - 2017",
    desc: "University of Mumbai.",
    img: collegeLogo,
  },
];

// Icons and screenshots come from each app's public Google Play listing.
const playImage = (id, size) =>
  `https://play-lh.googleusercontent.com/${id}=${size}-rw`;
const icon = (id) => playImage(id, "w240-h240");
const shots = (...ids) => ids.map((id) => playImage(id, "w720-h1280"));
const playStore = (id) => `https://play.google.com/store/apps/details?id=${id}`;

export const projectFilters = ["All", "Fintech", "Enterprise", "Consumer"];

export const projects = [
  {
    id: "bhim",
    title: "BHIM UPI",
    shortTitle: "BHIM",
    date: "2025 - 2026",
    company: "Applied Cloud Computing",
    category: "Fintech",
    description:
      "NPCI's UPI payments app (200M+ downloads, 16M+ monthly users). I re-architected its navigation with React Navigation 6+, making it 15% faster.",
    highlights: [
      "Re-architected navigation with React Navigation 6+, improving navigation speed by 15%.",
      "Built app modules and reusable components for Android and iOS.",
      "Fixed Android and iOS navigation crashes through root cause analysis.",
      "Supported production releases and built an OTA update proof of concept.",
    ],
    tags: ["React Native", "TypeScript", "React Navigation", "UPI"],
    icon: icon(
      "rPJLwugORRZudZYpG6HrP2ejHgdinQzqkKgdPvsoCM5jc_7d507xaYCVUWELWOTu2OEEdwtZNJ7ySq5Mpj2S7DQ"
    ),
    screenshots: shots(
      "RZWilkfl43Pka3stNRYBHyjL1HR5uVKJrsi5_fP6g1a8qcVnFOER92iZoCZ5u_awVZychXMgnMRlP-yoE0g6",
      "BCj9aIWpK15aXHkEWpWIVKr0NDZT2RHs-w921FBsemNRzHPCkpb_YdiVG8M5_Hu8f80abW6DKnlS6q9Gk_UTVNo",
      "VGWoJK8C3CaEaLt4DG4ZeJcTrGH2l4Z80tx_R7NodrSVbXdEDbMG_BEVFool1xxekkD5Oo4mT6_HztbC-dIo",
      "RYF8wxt0XyrF5UKgpjxY1YfCxJnRIkSAlpbldL88nzfn82ljEElDlYVV6mfSNn0f39ltRMp64cV4tr3_hwa9GQ"
    ),
    playStore: playStore("in.org.npci.upiapp"),
  },
  {
    id: "lifelong",
    title: "Lifelong Flow (ERP)",
    shortTitle: "Lifelong",
    date: "2026",
    company: "8848 Digital LLP",
    category: "Enterprise",
    description:
      "Enterprise app covering HRMS, WMS, POS, TMS, Vendor Portal and Master Carton, running on Honeywell handheld scanners with Bluetooth label printing.",
    highlights: [
      "5 HRMS modules including biometric attendance, leave and expense claims.",
      "6 WMS modules: GRN, put-away, pick list, packing, cycle count and audits.",
      "Long and dense barcode scanning with react-native-vision-camera.",
      "Dev, UAT and Production builds via product flavors, with 99%+ uptime in production.",
    ],
    tags: ["React Native", "TypeScript", "VisionCamera", "Bluetooth"],
    icon: icon(
      "ArTtSRRBMpT7sc7FZj-eu9rl-IqdWX1ztAVSBdcRDZLLURgkeu4VNEwtmXyllD3fuM6nUJnuGazq4LUojS6SRQ"
    ),
    screenshots: shots(
      "Vcu_2LUOb8zfaspWQOxJLj4R5Yk3oYzZE6EqTQPqib5DEcCL1M6CUDnRsQrUU5o5y48JfROqoiZ6whiPVVU7AA",
      "1BzXrP7aqTzhmU0NFk-eSXexraQ1GAJA1WEI5bOqJaoguEa_LgdPWo0QhmPwgHYS_rrDgaMvxwa6ex6zbYd9VA",
      "RaMZugsoC1lplTSkBPUSgmnqVW6BOzoGsa-WeacS4W9XwCI4JNMQRkkkyM7t0FbGRoiOEaWvUryGmF3k8Nlw3g",
      "L4CEUhkHCDeecDFHm9rtCTkQHmQtlPQD4t5Uxa49rNHf5IEo5Px5t1I215MDzObDqfssHehGvPoTdlhORbpHKg"
    ),
    playStore: playStore("com.lifelong.flow"),
  },
  {
    id: "berain",
    title: "Berain SFA",
    shortTitle: "Berain SFA",
    date: "2024 - 2025",
    company: "Aventior Digital",
    category: "Enterprise",
    description:
      "Sales Force Automation app for 600+ water delivery partners with on-device TensorFlow Lite detection, OpenCV image checks, live tracking and Bluetooth printing.",
    highlights: [
      "Order, delivery and photo-capture workflows that replaced paper records.",
      "OpenCV quality check that cut invalid image uploads by 30%.",
      "TensorFlow Lite native module detecting bottles and cartons on device.",
      "Live location tracking and Bluetooth receipt and invoice printing.",
    ],
    tags: ["React Native", "TensorFlow Lite", "OpenCV", "Bluetooth"],
    icon: icon(
      "DBDmHBoQnPGEQy4LO5HLnrATEsIz4ct_5ZTUUQX6J4-we87SABuZL8L9-7LqfonQLCYWFDQWL8uGfygCLjkQFYk"
    ),
    screenshots: shots(
      "A_x8k8cgsBLIemBiUOZqnyEfGKZEWv4dSkx39qyA4P0nb0ETKKk_pWsEpqDo__NrqzyC5iiFiw5lkZhTHOFrlA",
      "mnloF_FhUixtm-bfnEdBKhGaVpiyOFi4u0bEM_k44z-3OVK06oMkJ-wAN9QGkOJS5-ufqcx3nbSSQoCfGrvScJ8",
      "wMYsy7z4nlAM9HYnbF1LydUlyWax23TvIDfGX4RfnJ2xQOw_DY0wD0Sl3IpysSECv1XZjFwWgC_0SYQGgfVNV_g",
      "sCVZmMc8OjNbsRiVPC2oU2p_3e41DRdC5EztgjtsBfRtYvkTXMNHC_SBbd9kL6g8m02NhxnW-F-CSoju56eo3w"
    ),
    playStore: playStore("com.berainsfa"),
  },
  {
    id: "sunnah-nikaah",
    title: "Sunnah Nikaah",
    shortTitle: "Sunnah Nikaah",
    date: "2023 - 2024",
    company: "Confidev Tech",
    category: "Consumer",
    description:
      "Matrimony app I built solo, owning all mobile development from features to Google Play and App Store releases.",
    highlights: [
      "Full mobile UI in TypeScript with responsive layouts for Android and iOS.",
      "Razorpay payment gateway for secure in-app payments.",
      "Builds, signing and store submissions on both stores.",
    ],
    tags: ["React Native", "TypeScript", "Razorpay"],
    icon: icon(
      "p5PC7agFoor1PwEGdnX6ugPkavXtO11rRt0vl4k4nO4bnS4a6hFJNFKqoZfdFqXuvw7zc5bwTsFVsQD-kw4iLA"
    ),
    screenshots: shots(
      "KqLrCAUsAC3tertT_uldAkzXTHdtdWm964-m4HUOX2YCis5z9Lk4aunAWRgihFwhn-Dd5s5OC7LZExGd-rOXWg",
      "Xz2Nkm_1-tgCXCsAriB0TW0wLSE4aEBPJwIFe9xVv8ExNho1w3G3CIiaZsJzksMosUFI7gjv0PgFmDD218KOXw",
      "rwgraL01zTUlmEN871vxsHjQfD6UAdI7uMBL6ru7pGwzw_sGWMDB9QDGL0Yq1OfPycl-iTD_pG3Rv_kUkiT3VQ",
      "png07I6JKfYz_bsBag1oFWTY6PmmMwLu-yW59xrf6b-TPuUKjriO64LkDeRDOB6ir_Wx-fiy3qqLtRC6mLW-DA"
    ),
    playStore: playStore("com.sunnahshaadi"),
  },
  {
    id: "nexus-ikk",
    title: "Nexus-IKK",
    shortTitle: "Nexus-IKK",
    date: "2020 - 2021",
    company: "",
    category: "Consumer",
    description:
      "Product app for a construction-industry brand, developed and deployed to both Android and iOS stores.",
    highlights: ["Developed and deployed to Google Play and the App Store."],
    tags: ["React Native", "Android", "iOS"],
    icon: icon(
      "idMi9pT2f5NlBfzr4VmhW7IZc12gFM37J12JD-LWvysvVMKlQ-SuezbJeXgAk0AZryjzASthUkdqBC2WKpnFWg"
    ),
    screenshots: shots(
      "o_Nn4MWC9jshf9-duL3Orvmw1a_CwRgYChHUo_An_1SoTFzg8GTOTd3Olp8Z9WiuItGp76EIWExbV4KBqEvwkQ",
      "bqry2tuiJc0Om66FgNO4HzEtdq3VRUasTbOPaKpt88jH-iUkDBDd5VjRhXq1FhCoXPei_FPkvu_gzSm6OuM",
      "Itx2OR5akXI2BjtwGZWjT_I9kte1r8NQfqNw6gn859wppm0O50nYCAWwCl2pQQJayRjLungK9B76tqDKx0LfzZg"
    ),
    playStore: playStore("com.nexusikk"),
  },
];
