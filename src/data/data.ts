import arcadeIcon from "../assets/images/icon-arcade.svg";
import advancedIcon from "../assets/images/icon-advanced.svg";
import proIcon from "../assets/images/icon-pro.svg";

export interface CardItems {
  id: number;
  img: string;
  title: string;
  monthlyPrice: number;
  yearlyPrice: number;
}

export interface AddonItems {
  id: number;
  addonsCategory: string;
  addonsDescription: string;
}

export const cards: CardItems[] = [
  {
    id: 1,
    img: arcadeIcon,
    title: "Arcade",
    monthlyPrice: 9,
    yearlyPrice: 90,
  },
  {
    id: 2,
    img: advancedIcon,
    title: "Advanced",
    monthlyPrice: 12,
    yearlyPrice: 120,
  },
  {
    id: 3,
    img: proIcon,
    title: "Pro",
    monthlyPrice: 15,
    yearlyPrice: 150,
  },
];
