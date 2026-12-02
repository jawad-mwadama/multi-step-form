import { useNavigate } from "react-router";

export default function Button() {
  const navigate = useNavigate();

  function handleNext() {
    navigate("/form/select-plan");
  }
  return (
    <div className="mt-3 flex justify-between">
      <div></div>
      <button
        onClick={handleNext}
        className="inset-x-0 block rounded-md bg-blue-950/94 px-4 py-2 text-white hover:cursor-pointer hover:bg-blue-950/50 hover:duration-200 hover:ease-in-out"
      >
        <span>Next Step</span>
      </button>
    </div>
  );
}
