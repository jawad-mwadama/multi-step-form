import { Outlet } from "react-router";
import SideBar from "./SidebarLayout/SideBar";

export default function MultiStepForm() {
  return (
    <main className="mx-auto flex h-screen items-center justify-center bg-blue-100">
      <div className="flex-col justify-between gap-x-6 rounded-lg bg-white p-4 sm:flex sm:flex-row">
        <SideBar />
        <section>
          <Outlet />
        </section>
      </div>
    </main>
  );
}
