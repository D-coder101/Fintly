import { FaStar } from "react-icons/fa";

interface TestimonialProps {
  description?: string;
  name: string;
  company: string;
  job: string;
  imgSrc: string;
}

function TestimonialCard({
  description,
  name,
  company,
  job,
  imgSrc,
}: TestimonialProps) {
  return (
    <li className="relative h-100">
      <img src={imgSrc} alt="slider-img" className="size-full" />

      {/*overlay content */}
      <div className="absolute grid items-end p-6 size-full top-0">
        <div className="backdrop-blur-xl bg-white/30 p-4 w-full space-y-4 text-white font-semibold">
          {description && <p className="text-lg">{description}</p>}
          <p className="flex flex-col gap-y-3">
            <span className="flex space-x-1 text-xs md:text-sm lg:text-base">
              {Array.from({ length: 5 }, () => (
                <FaStar />
              ))}
            </span>
            <span className="text-xl sm:text-2xl">{name}</span>
          </p>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-xs sm:text-sm md:text-base">{company}</p>
              <p className="text-[10px] sm:text-xs ">{job}</p>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export default TestimonialCard;
