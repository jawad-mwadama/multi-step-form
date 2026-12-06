import { useLocation, useNavigate } from "react-router";
import { formSteps } from "../../data/formSteps";

export default function Button() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const currentIndex = formSteps.findIndex((step) => step.path === pathname);

  const previousStep = formSteps[currentIndex - 1];
  const nextStep = formSteps[currentIndex + 1];

  function handleNext() {
    if (nextStep) {
      navigate(nextStep.path);
    }
  }

  function handleBack() {
    if (previousStep) {
      navigate(previousStep.path);
    }
  }

  return (
    <div className="mt-3 flex justify-between">
      {previousStep ? (
        <button
          type="button"
          onClick={handleBack}
          className="text-gray-500 hover:text-blue-950"
        >
          Go Back
        </button>
      ) : (
        <span />
      )}

      {nextStep && (
        <button
          type="button"
          onClick={handleNext}
          className="rounded-md bg-blue-950 px-4 py-2 text-white hover:bg-blue-900"
        >
          Next Step
        </button>
      )}
    </div>
  );
}
