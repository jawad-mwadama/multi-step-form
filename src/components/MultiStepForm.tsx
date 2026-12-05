import { Outlet } from "react-router";
import SideBar from "./SidebarLayout/SideBar";

export default function MultiStepForm() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-blue-100 p-4">
      <div className="flex min-h-140 w-full max-w-4xl gap-6 rounded-lg bg-white p-4">
        <SideBar />

        <section className="flex min-w-0 flex-1 flex-col">
          <Outlet />
        </section>
      </div>
    </main>
  );
}
