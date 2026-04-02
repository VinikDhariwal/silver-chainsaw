import { useState } from "react";
import { generateTicket, sum } from "./helper";
import Ticket from "./Ticket";
import Button from "./Button";

export default function Lottery({ n, winCondition }) {
  let [ticket, setTicket] = useState(generateTicket(n));

  let isWinner = winCondition(sum(ticket)); // ✅ call the function with the ticket sum

  let buyTicket = () => {
    setTicket(generateTicket(n));
  };

  return (
    <div>
      <h1>Lottery Game</h1>
      <Ticket ticket={ticket} />
      <Button action={buyTicket}/>
      <h3>{isWinner && "Congratulations you won!"}</h3>
    </div>
  );
}