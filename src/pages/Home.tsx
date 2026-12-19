import Hero from "../ui/Hero";
import Section from "../ui/Section";
import { FiBarChart2, FiDollarSign, FiZap } from "react-icons/fi";
import FeatureCard from "../ui/FeatureCard";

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

function Home() {
  return (
    <div>
      <Hero />
      <Section
        category="product"
        title="Financial software to fuel your growth"
        description="Spend smarter, lower your bills, get cashback on everything you buy,
            and unlock credit to grow your business."
      >
        <div className="grid gap-30">
          <div className="relative grid justify-self-center  gap-10">
            <img src="screen.png" alt="screen" className="shadow-2xl" />
            <img
              src="iphone.png"
              alt="screen"
              className="absolute top-0 -translate-x-1/2 translate-y-1/8 hidden lg:block md:h-auto"
            />
            <img
              src="iphone.png"
              alt="screen"
              className="w-4/10 justify-self-center lg:hidden md:h-auto"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {productFeatures.map(({ description, icon, title }) => (
              <FeatureCard
                key={title}
                title={title}
                icon={icon}
                description={description}
              />
            ))}
          </div>
        </div>
      </Section>
      <Section />
      <Section
        category="features"
        title="All you need to run your finances effectively"
        description="Open a full-featured account in with virtual cards in less than 5 minutes."
      />
      <Section
        category="pricing"
        title="Plans that fit your scale"
        description="Simple, transparent pricing that grows with you. Try any plan free for 30 days."
      />
      {/* <Section category="pricing" /> */}
    </div>
  );
}

export default Home;
