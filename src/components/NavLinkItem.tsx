"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkItemProps {
  slug: string;
  nameBn: string;
  icon: string;
}

export default function NavLinkItem({ slug, nameBn, icon }: NavLinkItemProps) {
  const pathname = usePathname();
  const href = `/category/${slug}`;
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition ${
        isActive
          ? "bg-green-700 text-white"
          : "text-gray-800 hover:bg-base-200 hover:text-green-700"
      }`}
    >
      <span>{icon}</span>
      <span>{nameBn}</span>
    </Link>
  );
}