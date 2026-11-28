import Image from "next/image";

type LogoProps = {
  inverted?: boolean;
  priority?: boolean;
  className?: string;
};

export function Logo({ inverted = false, priority = false, className = "" }: LogoProps) {
  return (
    <Image
      src="/lestow-logo.svg"
      alt="Lestow"
      width={610}
      height={190}
      priority={priority}
      className={`h-11 w-auto ${inverted ? "brightness-0 invert" : ""} ${className}`}
    />
  );
}
