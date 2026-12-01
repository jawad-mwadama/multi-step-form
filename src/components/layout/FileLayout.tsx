import PersonalInfo from "../../components/form/steps/PersonalInfo";

// import SelectPlan from "../form/steps/SelectPlan";

export default function FileLayout() {
  return (
    <div className="flex h-full w-md justify-center border border-red-300">
      <PersonalInfo />
      {/* <SelectPlan /> */}
    </div>
  );
}
