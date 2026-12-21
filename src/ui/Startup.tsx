import { FaStar } from "react-icons/fa";
import { IoArrowBackOutline } from "react-icons/io5";
import Button from "./Button";

function Startup() {
  return (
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
            “We’ve been able to scale faster by combining our deposits, spend
            and controls in one account.”
          </p>
          <div className="space-y-3">
            <p className="flex justify-between">
              <span className="text-xl sm:text-2xl lg:text-3xl">
                Alisa Hester
              </span>
              <span className="flex space-x-1 text-xs lg:text-base">
                {Array.from({ length: 5 }, (_, i) => (
                  <FaStar key={i} />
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
  );
}

export default Startup;
