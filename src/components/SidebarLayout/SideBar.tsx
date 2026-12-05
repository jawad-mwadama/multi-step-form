import { sideBarNav } from "../../data/data";
import desktopSidebarimg from "../../assets/images/bg-sidebar-desktop.svg";
import mobileSidebarimg from "../../assets/images/bg-sidebar-mobile.svg";
import SideBarNavItems from "./SideBarNavItems";

export default function SideBar() {
  return (
    <aside className="relative">
      <picture>
        <source media="(min-width:1024px)" srcSet={desktopSidebarimg} />
        <source media="(min-width:640px)" srcSet={desktopSidebarimg} />
        <source
          media="(min-width:480px)"
          className="w-full"
          srcSet={mobileSidebarimg}
        />
        <img src={mobileSidebarimg} alt="sidebarimg" />
      </picture>
      <nav className="absolute top-0 flex content-center gap-8 p-6 sm:flex-col">
        {sideBarNav.map((navItem) => (
          <SideBarNavItems key={navItem.number} navItem={navItem} />
        ))}
      </nav>
    </aside>
  );
}
