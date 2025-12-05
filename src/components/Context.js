import { createContext, useState } from "react";

export let CartContext = createContext(null);
const Context = (props) => {
  let [data, setData] = useState({ item: [], count: 0 });

  return (
    <>
      <CartContext.Provider value={{ data, setData }}>
        {props.children}
      </CartContext.Provider>
    </>
  );
};

export default Context;
