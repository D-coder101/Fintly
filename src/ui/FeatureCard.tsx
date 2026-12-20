import type { IconType } from "react-icons";
import { FiArrowRight } from "react-icons/fi";

interface CardProps {
  title: string;
  description: string;
  showLearnBtn?: boolean;
  icon: IconType;
}

function FeatureCard({
  title,
  description,
  showLearnBtn = true,
  icon,
}: CardProps) {
  const Icon = icon;

  return (
    <li className="flex flex-col items-center justify-between gap-3 text-center">
      {/*icon */}
      <div className="bg-violet-100 rounded-full text-violet-700 flex-center w-fit p-1.5">
        <span className=" bg-violet-200 rounded-full p-1.5 text-lg">
          <Icon />
        </span>
      </div>
      {/*title */}
      <p className="font-medium text-black text-xl">{title}</p>
      {/*description */}
      <p className="font-medium text-center">{description}</p>
      {/*cta */}
      {showLearnBtn && (
        <button className="btn flex items-center gap-2 group focus:outline-none duration-300 ease-in-out transition-colors text-violet-600 hover:text-violet-800">
          Learn more{" "}
          <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-300 ease-in-out" />
        </button>
      )}
    </li>
  );
}

export default FeatureCard;
