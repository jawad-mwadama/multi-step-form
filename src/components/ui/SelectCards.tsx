import type { CardItems } from "../../data/data";

interface SelectCardProps {
  cardItems: CardItems[];
}

function SelectCards({ cardItems }: SelectCardProps) {
  return (
    <div className="py-4">
      {cardItems.map((card) => {
        return (
          <div key={card.id} className="flex flex-row justify-between">
            <img src={card.img} alt={card.title} />
            <h3>{card.title}</h3>
            <p>${card.price}/mo</p>
          </div>
        );
      })}
    </div>
  );
}

export default SelectCards;
