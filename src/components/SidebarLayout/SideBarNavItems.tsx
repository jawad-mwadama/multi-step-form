import { NavLink } from "react-router";
import type { formSteps } from "../../data/formSteps";

type Step = (typeof formSteps)[number];

interface SideBarNavItemsProps {
  navItem: Step;
}

export default function SideBarNavItems({ navItem }: SideBarNavItemsProps) {
  return (
    <NavLink to={navItem.path} className="flex items-center gap-4">
      {({ isActive }) => (
        <>
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full border font-semibold transition-colors ${
              isActive
                ? "border-sky-200 bg-sky-200 text-blue-950"
                : "border-white bg-transparent text-white"
            }`}
          >
            {navItem.number}
          </span>

          <div>
            <p className="hidden text-xs text-gray-400 md:block">
              STEP {navItem.number}
            </p>

            <h3 className="hidden text-sm font-bold text-white md:block">
              {navItem.title}
            </h3>
          </div>
        </>
      )}
    </NavLink>
  );
}
