import arcadeIcon from "../assets/images/icon-arcade.svg";
import advancedIcon from "../assets/images/icon-advanced.svg";
import proIcon from "../assets/images/icon-pro.svg";
export interface SideBarNavItem {
  number: number;
  title: string;
  description: string;
}

export interface CardItems {
  id: number;
  img: string;
  title: string;
  price: number;
}

export const sideBarNav: SideBarNavItem[] = [
  {
    number: 1,
    title: "YOUR INFO",
    description: "YOUR INFO",
  },
  {
    number: 2,
    title: "SELECT PLAN",
    description: "SELECT PLAN",
  },
  {
    number: 3,
    title: "ADD-ONS",
    description: "ADD-ONS",
  },
  {
    number: 4,
    title: "SUMMARY",
    description: "SUMMARY",
  },
];

export const cards: CardItems[] = [
  {
    id: 1,
    img: arcadeIcon,
    title: "Arcade",
    price: 9,
  },
  {
    id: 2,
    img: advancedIcon,
    title: "Arcade",
    price: 9,
  },
  {
    id: 3,
    img: proIcon,
    title: "Arcade",
    price: 9,
  },
];
