import { useState } from "react";

export default function PracticeCounter() {
  const [count, setCount] = useState(0);

  function addOne() {
    setCount(previousCount => previousCount + 1);
  }

  function resetCount() {
    setCount(0);
  }
  function minusOne() {

    setCount(previousCount => {
      if (previousCount > 0) {
        return previousCount - 1;
      }

      return 0;
    });
  }


  return (
    <div>
      <p>Practice count: {count}</p>
      <button type="button" className="py-1 px-2 rounded-sm border" onClick={minusOne}>-1</button>
      <button type="button" className="py-1 px-2 rounded-sm border" onClick={addOne}>+1</button>
      <button type="button" className="py-1 px-2 rounded-sm border" onClick={resetCount}>-Reset</button>
    </div>
  );
}
