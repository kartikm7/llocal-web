import { ModeToggle } from "./dark-mode-toggle";
import Link from "next/link";

export const KratosNavbar = () => {
  return (
    <nav className="font-mono fixed z-50 w-full top-0 p-5 flex justify-between items-center backdrop-blur-lg border-b-2">
      <Link href="https://llocal.in/kratos">
        <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-all">
          <span className="text-xl font-mono dark:text-[#ffa500]">kratos</span>
        </div>
      </Link>
      <div className="flex items-center gap-4">
        <Link href="https://github.com/kartikm7/kratos" target="_blank" rel="noopener noreferrer">
          <span className="font-mono text-sm hover:opacity-80 transition-all">GitHub</span>
        </Link>
        <ModeToggle />
      </div>
    </nav>
  );
};
