import type { SideBarNavItem } from "../../data/data";

interface SideBarNavItemsProps {
  navItem: SideBarNavItem;
  currentNav: number;
}

export default function SideBarNavItems({
  navItem,
  currentNav,
}: SideBarNavItemsProps) {
  const isActive = currentNav === navItem.number;

  return (
    <div>
      <div className="flex items-center gap-4">
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-full border hover:cursor-pointer ${
            isActive
              ? "border-sky-200 bg-sky-200 text-blue-950"
              : "border-white text-white"
          }`}
        >
          {navItem.number}
        </span>

        <div>
          <p className="text-xs text-gray-400">STEP {navItem.number}</p>
          <h3 className="text-sm font-bold text-white">{navItem.title}</h3>
        </div>
      </div>
    </div>
  );
}
