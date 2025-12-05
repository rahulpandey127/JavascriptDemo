import React, { useCallback, useMemo, useState } from "react";
import ChildA from "./ChildA";

const Practice = () => {
  let [count, setCount] = useState(0);
  let [num, setNum] = useState(0);

  function handleCount() {
    console.log("calculating");
    setCount(count + 1);
  }

  function handleReset() {
    setCount(0);
  }

  function summer() {
    let sum = 0;
    for (let i = 0; i <= 1000000000; i++) {
      sum = sum + i;
    }
  }

  function handleNum() {
    setNum(() => num + 1);
  }

  let master = useMemo(() => {
    summer(count);
  }, [count]);

  //   function handleInput() {}
  //   let callback = useCallback(handleChange, []);
  return (
    <div>
      {/* <ChildA handle={callback} /> */}
      <div>count is = {count}</div>
      <input type="text" onChange={handleCount} />
      <button onClick={handleReset}>Rest</button>
      <div>{num}</div>
      <button onClick={handleNum}>Number</button>
    </div>
  );
};

export default Practice;
