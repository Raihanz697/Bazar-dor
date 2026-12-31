


import { getCategories } from "@/lib/api";
import NavLinkItem from "./NavLinkItem";

const fallbackIcons = ["🍚", "🫘", "🛢️", "🥬", "🐟", "🍗", "🥛", "🌶️"];

const NavLinks = async () => {
  const data = await getCategories();

  return (
    <div className="border-t border-gray-200 bg-base-100">
      <div className="mx-auto flex max-w-6xl w-[95%] items-center gap-3 overflow-x-auto py-2.5">
        {data.map((n, i) => (
          <NavLinkItem
            key={n.slug}
            slug={n.slug}
            nameBn={n.nameBn}
            icon={n.icon || fallbackIcons[i % 8]}
          />
        ))}
      </div>
    </div>
  );
};

export default NavLinks;
