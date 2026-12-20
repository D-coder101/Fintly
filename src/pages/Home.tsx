import Hero from "../ui/Hero";
import Section from "../ui/Section";
import { FiBarChart2, FiDollarSign, FiZap } from "react-icons/fi";
import FeatureCard from "../ui/FeatureCard";
import Button from "../ui/Button";
import { FaStar } from "react-icons/fa";
import { IoArrowBackOutline } from "react-icons/io5";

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

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {productFeatures.map(({ description, icon, title }) => (
              <FeatureCard
                key={title}
                title={title}
                icon={icon}
                description={description}
              />
            ))}
          </ul>
        </div>
      </Section>
      <Section showHeader={false}>
        <div className="grid items-center md:grid-cols-2 gap-15 lg:w-9/10 mx-auto">
          {/*slider */}
          <div className="relative">
            <img
              src="pic1.jpg"
              alt="startup-img"
              className="w-full h-120 md:h-150 object-cover"
            />
            {/*overlay content */}
            <div className="backdrop-blur-xl bg-white/30 p-4 md:p-6 lg:p-8 h-1/2 grid absolute bottom-0 text-white font-semibold">
              <p className="sm:text-xl lg:text-2xl">
                “We’ve been able to scale faster by combining our deposits,
                spend and controls in one account.”
              </p>
              <div className="space-y-3">
                <p className="flex justify-between">
                  <span className="text-xl sm:text-2xl md:text-3xl">
                    Alisa Hester
                  </span>
                  <span className="flex space-x-1 text-xs md:text-base">
                    {Array.from({ length: 5 }, () => (
                      <FaStar />
                    ))}
                  </span>
                </p>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-[11px] sm:text-sm md:text-base">
                      Finance Manager, Hourglass
                    </p>
                    <p className="text-[10px] sm:text-xs md:text-sm font-normal">
                      Web Design Agency
                    </p>
                  </div>
                  <div className=" flex space-x-5">
                    <span className="size-8 md:size-10 lg:size-12 flex-center rounded-full border">
                      <IoArrowBackOutline />
                    </span>
                    <span className="size-8 md:size-10 lg:size-12 rotate-180 flex-center rounded-full border">
                      <IoArrowBackOutline />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/*content */}
          <div className="space-y-6 text-center md:text-start">
            <p className="text-black text-3xl lg:text-5xl font-semibold">
              Join 4,000+ startups growing with Untitled
            </p>
            <p className="">Start your 30-day free trial today.</p>
            <div className="flex gap-3 items-center justify-center md:justify-start">
              <Button size="lg" variant="primary_outline">
                Learn more
              </Button>
              <Button size="lg">Get started</Button>
            </div>
          </div>
        </div>
      </Section>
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
