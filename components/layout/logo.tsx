import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Logo({
  className,
  href = "/",
  priority = false,
}: {
  className?: string;
  href?: string;
  priority?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-label="Enclecta Ventures — home"
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      <Image
        src="/brand/enclecta-ventures.png"
        alt=""
        width={240}
        height={80}
        priority={priority}
        className="block h-9 w-auto sm:h-10 lg:h-11"
      />
    </Link>
  );
}
