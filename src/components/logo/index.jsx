import Image from "next/image";

const size = { width: 475, height: 95, unoptimized: true, loading: "eager" };

export default function Logo({ className = "h-7 w-auto" }) {
  return (
    <>
      <Image src="/images/logo/logo-light.png" alt="berat.dev" {...size} className={`${className} dark:hidden`} />
      <Image src="/images/logo/logo-dark.png" alt="berat.dev" {...size} className={`${className} hidden dark:block`} />
    </>
  );
}
