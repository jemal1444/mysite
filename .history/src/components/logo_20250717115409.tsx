// components/logo.tsx
import Link from "next/link";
import { SiCodeforces } from "react-icons/si"; // optional icon

const Logo = () => {
  return (
    <Link href="/" className="text-xl md:text-2xl font-bold text-primary hover:opacity-80 flex items-center gap-2">
      <SiCodeforces className="text-accent" />
      <span className="tracking-tight">Jemal<span className="text-accent">.dev</span></span>
    </Link>
  );
};

export default Logo;
