import type { ReactNode } from "react";
import { card } from "./card-context";
import type { cardvalue } from "./card-context";

export const CardProvider = ({ children }: { children: ReactNode }) => {
  const cards: cardvalue[] = [
    {
      id: 1,
      title: "Card One",
      description: "Description for card one.",
    },
    {
      id: 2,
      title: "Card Two",
      description: "Description for card two.",
    },
    {
      id: 3,
      title: "Card Three",
      description: "Description for card three.",
    },
  ];

  return <card.Provider value={cards}>{children}</card.Provider>;
};
