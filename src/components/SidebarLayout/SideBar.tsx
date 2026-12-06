import desktopSidebarimg from "../../assets/images/bg-sidebar-desktop.svg";
import mobileSidebarimg from "../../assets/images/bg-sidebar-mobile.svg";
import SideBarNavItems from "./SideBarNavItems";
import { formSteps } from "../../data/formSteps";

export default function SideBar() {
  return (
    <aside className="relative">
      <picture>
        <source media="(min-width:1024px)" srcSet={desktopSidebarimg} />
        <source media="(min-width:640px)" srcSet={mobileSidebarimg} />
        <source
          media="(min-width:480px)"
          className="w-full"
          srcSet={mobileSidebarimg}
        />
        <img
          src={mobileSidebarimg}
          className="h-full w-full object-cover"
          alt="sidebarimg"
        />
      </picture>

      <nav
        aria-label="Form progress"
        className="absolute top-10 left-1/2 flex w-max -translate-x-1/2 flex-row gap-4 p-3 md:top-0 md:left-0 md:w-auto md:translate-x-0 md:flex-col md:gap-8 md:p-6"
      >
        {formSteps.map((step) => (
          <SideBarNavItems key={step.number} navItem={step} />
        ))}
      </nav>
    </aside>
  );
}
