import type { CardItems } from "../../data/data";

interface SelectCardProps {
  cardItems: CardItems[];
}

function SelectCards({ cardItems }: SelectCardProps) {
  return (
    <div className="mt-4 grid grid-cols-1 gap-3 py-4 md:grid-cols-3 md:gap-4">
      {cardItems.map((card) => {
        return (
          <button
            type="button"
            key={card.id}

            className={`flex cursor-pointer items-start gap-4 rounded-lg border border-gray-300 bg-white p-4 text-left transition-colors hover:border-indigo-600 md:flex-col md:justify-between md:gap-10`}
          >
            <img src={card.img} alt="" className="h-10 w-10" />

            <div>
              <h3 className="font-bold text-blue-950">{card.title}</h3>
              <p className="text-sm text-gray-400">${card.price}</p>

              <p className="mt-1 text-xs font-medium text-blue-950">
                2 months free
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

export default SelectCards;
