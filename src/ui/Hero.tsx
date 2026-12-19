import { AiOutlinePlayCircle } from "react-icons/ai";
import Button from "./Button";
import Header from "./Header";

function Hero() {
  return (
    <section className="min-h-screen grid grid-rows-[auto_1fr]" id="top">
      <Header />
      <div className="grid self-center gap-y-6 md:gap-10 lg:gap-x-20 grid-rows-2 md:grid-rows-1 md:grid-cols-2 mx-auto w-[95%] md:max-w-7xl items-center">
        <div className="space-y-8">
          <div className="text-center md:text-left">
            <p className="text-black text-4xl sm:text-5xl md:text-6xl font-semibold">
              Smart business
            </p>
            <p className="text-black text-4xl sm:text-5xl md:text-6xl font-semibold">
              credit cards
            </p>
          </div>
          <p className="text-xl text-center md:text-left">
            Untitled is a next-gen financial technology company in the process
            of reinventing banking.
          </p>
          <div className="flex gap-2 items-center justify-center md:justify-start">
            <Button size="lg" variant="primary_outline">
              <AiOutlinePlayCircle className="size-6" />
              Demo
            </Button>
            <Button size="lg">Sign up</Button>
          </div>
        </div>

        {/*stacked card pics */}
        <div>
          <img src="cards.png" alt="cards" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
