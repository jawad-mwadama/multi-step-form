import { sideBarNav } from "../../data/data";
import desktopSidebarimg from "../../assets/images/bg-sidebar-desktop.svg";
import SideBarNavItems from "./SideBarNavItems";

interface SideBarProps {
  currentNav: number;
}

export default function SideBar({ currentNav }: SideBarProps) {
  return (
    <aside className="relative">
      <img src={desktopSidebarimg} alt="sidebarimg" />
      <nav className="absolute top-0 flex flex-col gap-8 p-6">
        {sideBarNav.map((navItem) => (
          <SideBarNavItems
            key={navItem.number}
            navItem={navItem}
            currentNav={currentNav}
          />
        ))}
      </nav>
    </aside>
  );
}
