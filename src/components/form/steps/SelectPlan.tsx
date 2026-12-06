import { useState } from "react";

import Button from "../../../ui/Button";
import Toggle from "../../../ui/Toggle";
import SelectCards from "../../../ui/SelectCards";

import { cards } from "../../../data/data";

export default function SelectPlan() {
  const [selectedPlanId, setSelectedPlanId] = useState<number | null>(null);

  const [yearly, setYearly] = useState(false);

  return (
    <section className="mx-auto flex h-full w-full max-w-lg flex-col justify-between p-4">
      <div className="mt-3">
        <h3 className="py-3 text-start text-3xl font-bold tracking-wide text-blue-950">
          Select your plan
        </h3>

        <p className="py-4 text-gray-500">
          You have the option for monthly or yearly billing
        </p>

        <SelectCards
          cardItems={cards}
          selectedPlanId={selectedPlanId}
          yearly={yearly}
          onSelect={setSelectedPlanId}
        />

        <Toggle checked={yearly} onChange={setYearly} />
      </div>

      <Button />
    </section>
  );
}
