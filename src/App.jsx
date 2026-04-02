import Lottery from "./Lottery";
import './App.css';
import { sum } from "./helper";

function App() {
  let winCondition = (ticketSum) => {  // ✅ receives a number, not an array
    return ticketSum === 15;
  }

  return (
    <>
      <Lottery n={3} winningSum={15} winCondition={winCondition} />
    </>
  );
}

export default App;