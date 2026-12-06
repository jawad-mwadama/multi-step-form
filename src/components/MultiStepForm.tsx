import { Outlet } from "react-router";
import SideBar from "./SidebarLayout/SideBar";

export default function MultiStepForm() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-blue-100 p-4">
      <div className="w-full flex-col rounded-lg bg-white p-4 md:flex md:min-h-140 md:max-w-4xl md:flex-row md:gap-6">
        <SideBar />

        <section className="flex min-w-0 flex-col md:flex-1">
          <Outlet />
        </section>
      </div>
    </main>
  );
}
