//import PersonalInfo from "../../features/multiStepForm/steps/PersonalInfo";

import SelectPlan from "../form/steps/SelectPlan";

export default function FileLayout() {
  return (
    <div className="flex justify-center">
      {/* <PersonalInfo /> */}
      <SelectPlan />
    </div>
  );
}
