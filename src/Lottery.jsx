import { useState } from "react";
import { generateTicket, sum } from "./helper";
import Ticket from "./Ticket";

export default function Lottery({ n, winningSum }) {
  const [ticket, setTicket] = useState(generateTicket(n));
  const isWinner = sum(ticket) === winningSum;

  const buyTicket = () => {
    setTicket(generateTicket(n));
  };

  return (
    <div>
      <h1>Lottery Game</h1>
      <Ticket ticket={ticket} />
      <button onClick={buyTicket}>Buy New Ticket</button>
      <h3>{isWinner && "Congratulations you won!"}</h3>
    </div>
  );
}