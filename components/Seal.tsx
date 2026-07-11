import Image from "next/image";

export default function Seal({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/provemastery_seal.png"
      alt="ProveMastery"
      width={512}
      height={512}
      priority
      className={className}
    />
  );
}
