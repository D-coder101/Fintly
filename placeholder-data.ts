import { FiBarChart2, FiDollarSign, FiEye, FiZap } from "react-icons/fi";
import { IoChatbubbleOutline } from "react-icons/io5";
import { MdOutlineKeyboardCommandKey } from "react-icons/md";

const productFeatures = [
  {
    icon: FiZap,
    title: "Unlimited cards",
    description:
      "Give your team the autonomy they need with access to as many cards as they need. Authorise purchases with a click. Simple.",
  },
  {
    icon: FiDollarSign,
    title: "Easy expense policies",
    description:
      "Every card comes with configurable spending limits, purchase restrictions, and cancellations for each employee and team.",
  },
  {
    icon: FiBarChart2,
    title: "Advanced analytics",
    description:
      "An all-in-one platform that helps you balance everything your team need to be happy and your finances in order.",
  },
];
const navLinks = ["product", "features", "pricing", "testimonies"];

const financeFeatures = [
  {
    icon: FiZap,
    title: "Unlimited cards",
    description:
      "Give your team the autonomy they need with access to as many cards as they need. Authorise purchases with a click. Simple.",
  },
  {
    icon: FiDollarSign,
    title: "Easy expense policies",
    description:
      "Every card comes with configurable spending limits, purchase restrictions, and cancellations for each employee and team.",
  },
  {
    icon: FiBarChart2,
    title: "Advanced analytics",
    description:
      "An all-in-one platform that helps you balance everything your team need to be happy and your finances in order.",
  },
  {
    icon: FiEye,
    title: "Real-time visibility on spending",
    description:
      "No more unpleasant surprises. Our in-app top line view of your business spending means you can see who’s spending what, when, & where.",
  },
  {
    icon: MdOutlineKeyboardCommandKey,
    title: "Connect the tools you already use",
    description:
      "Explore 100+ integrations that make your day-to-day workflow more efficient and familiar. Plus, our extensive developer tools.",
  },
  {
    icon: IoChatbubbleOutline,
    title: "Our people make the difference",
    description:
      "We’re an extension of your customer service team, and all of our resources are free. Chat to our friendly team 24/7 when you need help.",
  },
];

const pricingPlans = [
  {
    plan: "basic",
    price: 10,
    description: "Basic features for up to 10 users.",
    features: [
      "Access to basic features",
      "Basic reporting and analytics",
      "Up to 10 individual users",
      "20GB individual data each user",
      "Basic chat and email support",
    ],
    isRecommended: true,
  },
  {
    plan: "business",
    price: 20,
    description: "Advanced features and reporting.",
    features: [
      "200+ integrations",
      "Advanced reporting and analytics",
      "Up to 20 individual users",
      "40GB individual data each user",
      "Priority chat and email support",
    ],
  },
  {
    plan: "enterprise",
    price: 40,
    description: "Unlimited features.",
    features: [
      "Advanced custom fields",
      "Audit log and data history",
      "Unlimited individual users",
      "Unlimited individual data",
      "Personalised+priotity service",
    ],
  },
];

const testimonies = [
  {
    description: "",
    name: "Alisa Hester",
    company: "PM, Hourglass",
    job: "Web Design Agency",
    imgSrc: "pic2.jpg",
  },
  {
    description: "“We’ve really sped up our workflow using Untitled.”",
    name: "Rich Wilson",
    company: "COO, Command+R ",
    job: "Web Developement Agency",
    imgSrc: "pic3.jpg",
  },
  {
    description: "",
    name: "Annie Stanley",
    company: "Designer, Catalog ",
    job: "UX Agency",
    imgSrc: "pic4.jpg",
  },
  {
    description: "",
    name: "Johnny Bell",
    company: "PM, Sisyphus ",
    job: "Machine Learning",
    imgSrc: "pic5.jpg",
  },
];

const companyLogos = [
  "../../public/layers.png",
  "../../public/sisyphus.png",
  "../../public/circooles.png",
  "../../public/catalog.png",
  "../../public/quotient.png",
];

export {
  productFeatures,
  financeFeatures,
  pricingPlans,
  testimonies,
  navLinks,
  companyLogos,
};
