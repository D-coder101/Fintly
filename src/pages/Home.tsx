import { useEffect } from "react";
import { GiCheckMark } from "react-icons/gi";
import MarqueeImport from "react-fast-marquee";

import Hero from "../ui/Hero";
import Section from "../ui/Section";
import FeatureCard from "../ui/FeatureCard";
import {
  financeFeatures,
  pricingPlans,
  productFeatures,
} from "../../placeholder-data";
import Startup from "../ui/Startup";
import PricingCard from "../ui/PricingCard";
import Testimonials from "../ui/Testimonials";
import Button from "../ui/Button";
import Footer from "../ui/Footer";

// Handle Vite's CommonJS default export wrapper
const Marquee =
  (MarqueeImport as unknown as { default?: typeof MarqueeImport }).default ??
  MarqueeImport;
// import Carousel from "../ui/Carousel";

// import Pic1 from "../../public/img1.jpg";
// import Pic2 from "../../public/img2.jpg";
// import Pic3 from "../../public/img3.png";
// import Pic4 from "../../public/img4.jpg";
// import Pic5 from "../../public/img5.jpg";

// import Img1 from "../../public/pic1.jpg";
// import Img2 from "../../public/pic2.jpg";
// import Img3 from "../../public/pic3.jpg";
// import Img4 from "../../public/pic4.jpg";

// const slides = [Pic1, Pic2, Pic3, Pic4, Pic5];
// const images = [Img1, Img2, Img3, Img4];

function Home() {
  //observer to reveal section on scroll
  useEffect(() => {
    const allSection = document.querySelectorAll(".section");

    const sectionCallbackFunc: IntersectionObserverCallback = (
      entries,
      observer,
    ) => {
      const [entry] = entries;
      if (!entry.isIntersecting) return;

      entry.target.classList.remove("section--hidden");

      observer.unobserve(entry.target);
    };

    const options: IntersectionObserverInit = {
      root: null,
      threshold: 0.15,
    };

    const sectionObserver = new IntersectionObserver(
      sectionCallbackFunc,
      options,
    );

    allSection.forEach((section) => {
      sectionObserver.observe(section);
      section.classList.add("section--hidden");
    });

    return () => {
      sectionObserver.disconnect();
    };
  }, []);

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
        <Startup />
      </Section>
      <Section
        category="features"
        title="All you need to run your finances effectively"
        description="Open a full-featured account in with virtual cards in less than 5 minutes."
      >
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-y-20">
          {financeFeatures.map(({ description, icon, title }) => (
            <FeatureCard
              key={title}
              title={title}
              icon={icon}
              description={description}
              showLearnBtn={false}
            />
          ))}
        </ul>
      </Section>
      <Section
        category="pricing"
        title="Plans that fit your scale"
        description="Simple, transparent pricing that grows with you. Try any plan free for 30 days."
      >
        <ul className="grid grid-cols-1 lg:grid-cols-3 gap-10 pricing-section">
          {pricingPlans.map(
            ({ description, features, plan, price, isRecommended }, i) => (
              <PricingCard
                key={plan}
                description={description}
                features={features}
                plan={plan}
                price={price}
                isRecommended={isRecommended}
                index={i}
              />
            ),
          )}
        </ul>
      </Section>
      <Testimonials />
      <section className="py-20 px-6 md:px-10 lg:px-20">
        <div className="space-y-10">
          <p className="text-xl text-center">Trusted by 4,000+ companies</p>
          <ul>
            <Marquee speed={70} gradient>
              <li className="marquee-item">
                <img src="/layers.png" alt="Layers" />
              </li>
              <li className="marquee-item">
                <img src="/sisyphus.png" alt="Sisyphus" />
              </li>
              <li className="marquee-item">
                <img src="/circooles.png" alt="Circooles" />
              </li>
              <li className="marquee-item">
                <img src="/catalog.png" alt="Catalog" />
              </li>
              <li className="marquee-item">
                <img src="/quotient.png" alt="Quotient" />
              </li>
            </Marquee>
          </ul>
        </div>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center py-20 px-6 md:px-10 lg:px-20">
        <div className="space-y-10 text-center md:text-start">
          <p className="text-black text-3xl lg:text-5xl font-semibold">
            Get started in 5 minutes
          </p>
          <ul className="space-y-4 pl-4 flex flex-col items-center md:items-start">
            <li>
              <p className="flex items-center gap-x-3">
                <span className="p-1.5 text-violet-700 rounded-full size-6 flex-center bg-violet-100">
                  <GiCheckMark />
                </span>
                30-day free trial
              </p>
            </li>
            <li>
              <p className="flex items-center gap-x-3">
                <span className="p-1.5 text-violet-700 rounded-full size-6 flex-center bg-violet-100">
                  <GiCheckMark />
                </span>
                Peronalized onboarding
              </p>
            </li>
            <li>
              <p className="flex items-center gap-x-3">
                <span className="p-1.5 text-violet-700 rounded-full size-6 flex-center bg-violet-100">
                  <GiCheckMark />
                </span>
                Access to all features
              </p>
            </li>
          </ul>
          <div className="flex gap-3 items-center justify-center md:justify-start">
            <Button size="lg" variant="primary_outline">
              Learn more
            </Button>
            <Button size="lg">Get started</Button>
          </div>
        </div>
        <img src="screen.png" alt="screen" />
      </section>

      {/* <div className="max-w-lg h-80 p-2 bg-black">
        <Carousel autoSlide>
          {images.map((s) => (
            <img src={s} className="object-cover w-full min-h-full" />
          ))}
        </Carousel>
      </div> */}
      {/* <div className="flex h-[30vh] sm:h-[40vh] md:h-[45vh] relative ">
        <Carousel autoSlide={true} autoSlideInterval={3000}>
          {slides.map((img, i) => (
            <img
              key={i}
              src={img}
              alt=""
              className="object-cover shrink-0 w-full"
            />
          ))}
        </Carousel>
      </div> */}
      <Footer />
    </div>
  );
}

export default Home;
