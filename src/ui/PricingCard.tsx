import { GiCheckMark } from "react-icons/gi";
import Button from "./Button";
import type { CSSProperties } from "react";

interface PricingProps {
  plan: string;
  price: number;
  description: string;
  features: string[];
  isRecommended?: boolean;
  index: number;
}

function PricingCard({
  plan,
  price,
  description,
  features,
  isRecommended,
  index,
}: PricingProps) {
  return (
    <li
      style={{ "--index": index } as CSSProperties}
      className="rounded-xl shadow-lg border border-gray-200 pricing-card"
    >
      <div className="p-10 space-y-5 border-b border-gray-200">
        <p className="flex items-center justify-between">
          <span className="font-medium capitalize">{plan} plan</span>
          {isRecommended && (
            <span className="justify-self-center text-xs w-fit rounded-2xl text-violet-700 font-medium bg-violet-100 px-3 py-1">
              Popular
            </span>
          )}
        </p>
        <p>
          <span className="text-black text-5xl font-semibold">${price}</span>
          &nbsp;per month
        </p>
        <p>{description}</p>
        <div className="space-y-3 flex flex-col">
          <Button size="lg">Get started</Button>
          <Button size="lg" variant="primary_outline">
            Chat to sales
          </Button>
        </div>
      </div>

      {/*features */}
      <div className="p-10 space-y-6">
        <div>
          <p className="text-black uppercase font-semibold">features</p>
          <p className="">
            Everything in <strong className="capitalize">{plan}</strong>{" "}
            plus....
          </p>
        </div>
        <ul className="space-y-4">
          {features.map((text) => (
            <li key={text}>
              <p className="flex items-center gap-x-3">
                <span className="p-1.5 text-violet-700 rounded-full size-6 flex-center bg-violet-100">
                  <GiCheckMark />
                </span>
                {text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default PricingCard;
