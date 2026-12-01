import { Outlet } from "react-router";
// import FileLayout from "../components/layout/FileLayout";
import SideBar from "../components/layout/SideBar";

export default function MultiStepForm() {
  return (
    <main className="mx-auto flex h-screen items-center justify-center bg-blue-100">
      <div className="flex justify-between gap-x-6 rounded-lg bg-white p-4">
        <SideBar />
        <section>
          <Outlet />
        </section>
      </div>
    </main>
  );
}
