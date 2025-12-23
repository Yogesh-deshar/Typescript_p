import { Usecard } from "./card-context";

const Card = () => {
  const cards = Usecard();

  return (
    <>
      {cards.map((card) => (
        <div
          key={card.id}
          style={{
            border: "1px solid #ccc",
            padding: "16px",
            margin: "8px",
            borderRadius: "8px",
          }}
        >
          <h3>{card.title}</h3>
          <p>{card.description}</p>
        </div>
      ))}
    </>
  );
};

export default Card;
