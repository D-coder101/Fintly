import { cva, type VariantProps } from "class-variance-authority";
import cn from "../utils/cn";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps
  extends
    ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
  to?: string;
}

const buttonVariants = cva("btn focus:scale-[0.98] h-fit", {
  variants: {
    variant: {
      primary:
        "hover:shadow-xl border-1 bg-violet-600 text-white hover:bg-violet-700 border-violet-600 hover:border-violet-700 hover:-translate-y-0.5",
      primary_outline:
        "hover:shadow-xl border-1 bg-white hover:border-violet-600 hover:bg-violet-600 hover:text-white border-gray-300",
      primary_no_outline: "hover:text-violet-800",
      secondary:
        "bg-[#eba08c] text-black border-secondary border-3 hover:bg-black  hover:text-white",
      secondary_outline:
        "hover:bg-white focus:ring ring-offset-1 focus:ring-[#026ecf] hover:text-[#026ecf] border-[#026ecf] border-3 text-white hover:border-white",
    },
    size: {
      xs: "text-xs px-2.5 py-1",
      sm: "text-sm px-2.5 py-1 md:px-3 md:py-1.5",
      md: "text-sm px-4 py-2",
      //py-1
      lg: "text-base px-6 py-3",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "sm",
  },
});

const Button = ({
  children,
  className,
  variant,
  size,
  to,
  ...props
}: ButtonProps) => {
  if (to)
    return (
      <a
        target="_blank"
        referrerPolicy="no-referrer"
        href={to}
        className={cn(buttonVariants({ variant, size, className }))}
      >
        {children}
      </a>
    );

  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
