import type { SideBarNavItem } from "../../data/data";

interface SideBarNavItemsProps {
  navItem: SideBarNavItem;
}

export default function SideBarNavItems({ navItem }: SideBarNavItemsProps) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <span
          className={`"border-sky-200 text-blue-950" } flex h-9 w-9 items-center justify-center rounded-full border bg-sky-200 hover:cursor-pointer`}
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
