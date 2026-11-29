import FileLayout from "./components/layout/FileLayout";
import SideBar from "./components/layout/SideBar";

export default function App() {
  return (
    <div className="mx-auto flex h-screen items-center justify-center bg-blue-100">
      <div className="flex justify-between gap-x-8 rounded-lg bg-white p-4">
        <SideBar currentNav={2} />
        <FileLayout />
      </div>
    </div>
  );
}
