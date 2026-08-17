import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

type BrandLogoProps = {
  href?: string;
  size?: "nav" | "footer";
  className?: string;
  priority?: boolean;
  onClick?: () => void;
};

/** Brand logo — no container; soft white shade on the logo itself. */
export function BrandLogo({
  href = "/",
  size = "nav",
  className,
  priority,
  onClick,
}: BrandLogoProps) {
  const isFooter = size === "footer";

  const image = (
    <Image
      src="/images/ativakworks.png"
      alt={siteConfig.name}
      width={isFooter ? 280 : 200}
      height={isFooter ? 420 : 300}
      priority={priority}
      className={cn(
        "w-auto max-w-full object-contain object-left",
        isFooter
          ? "logo-glow-footer h-16 sm:h-24 md:h-28"
          : "logo-glow h-12 sm:h-14 md:h-16 lg:h-[4.25rem]",
        className,
      )}
      sizes={
        isFooter
          ? "(max-width: 640px) 64px, (max-width: 768px) 96px, 112px"
          : "(max-width: 640px) 48px, (max-width: 1024px) 56px, 68px"
      }
    />
  );

  if (!href) return image;

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label={siteConfig.name}
      className="inline-flex max-w-[9.5rem] items-center sm:max-w-[11rem] md:max-w-none"
    >
      {image}
    </Link>
  );
}
