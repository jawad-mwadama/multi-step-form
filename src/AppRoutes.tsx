import { Navigate, Route, Routes } from "react-router";

import MultiStepForm from "./components/MultiStepForm";
import PersonalInfo from "./components/form/steps/PersonalInfo";
import SelectPlan from "./components/form/steps/SelectPlan";
import Addons from "./components/form/steps/Addons";
import Summary from "./components/form/steps/Summary";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/form" replace />} />

      <Route path="/form" element={<MultiStepForm />}>
        <Route index element={<Navigate to="personal-info" replace />} />

        <Route path="personal-info" element={<PersonalInfo />} />
        <Route path="select-plan" element={<SelectPlan />} />
        <Route path="addons" element={<Addons />} />
        <Route path="summary" element={<Summary />} />
      </Route>

      <Route path="*" element={<Navigate to="/form/personal-info" replace />} />
    </Routes>
  );
}
