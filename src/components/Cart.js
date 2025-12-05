import React, { useContext } from "react";
import { CartContext } from "./Context";
const Cart = () => {
  let context = useContext(CartContext);
  let total = context.data.item.reduce((acc, ele) => {
    return acc + Number(ele.price);
  }, 0);

  return (
    <>
      <div className="procart">Cart</div>
      <div className="menu">
        <div>Items : {context.data.length}</div>
        <div>Amout: {total}</div>
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          width: "100%",
          padding: "10px",
        }}
      >
        {context.data.item.map((ele, index) => (
          <div key={index}>
            <div className="cart">
              <div>{ele.name}</div>
              <div>{ele.price}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Cart;
