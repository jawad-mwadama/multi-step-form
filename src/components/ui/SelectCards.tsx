import type { CardItems } from "../../data/data";

interface SelectCardProps {
  cardItems: CardItems[];
  selectedPlanId: number | null;
  yearly: boolean;
  onSelect: (id: number) => void;
}

function SelectCards({
  cardItems,
  selectedPlanId,
  yearly,
  onSelect,
}: SelectCardProps) {
  return (
    <div className="mt-4 mb-4 grid grid-cols-1 gap-3 py-4 md:grid-cols-3 md:gap-4">
      {cardItems.map((card) => {
        const isSelected = selectedPlanId === card.id;

        const price = yearly ? card.yearlyPrice : card.monthlyPrice;

        return (
          <button
            type="button"
            key={card.id}
            onClick={() => onSelect(card.id)}
            aria-pressed={isSelected}
            className={`flex cursor-pointer items-start gap-4 rounded-lg border p-4 text-left transition-colors md:flex-col md:justify-between md:gap-10 ${
              isSelected
                ? "border-indigo-600 bg-blue-50"
                : "border-gray-300 bg-white hover:border-indigo-600"
            }`}
          >
            <img src={card.img} alt="" className="h-10 w-10" />

            <div>
              <h3 className="font-bold text-blue-950">{card.title}</h3>

              <p className="text-sm text-gray-400">
                ${price}/{yearly ? "yr" : "mo"}
              </p>

              {yearly && (
                <p className="mt-1 text-xs font-medium text-blue-950">
                  2 months free
                </p>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}

export default SelectCards;
