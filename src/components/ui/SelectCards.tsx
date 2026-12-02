import type { CardItems } from "../../data/data";

interface cardItemProps {
  cardItem: CardItems;
}

function SelectCards({ cardItem }: cardItemProps) {
  return <div className="py-4">SelectCards</div>;
}

export default SelectCards;
