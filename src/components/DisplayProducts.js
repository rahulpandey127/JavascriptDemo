import React, { useContext } from "react";
import { CartContext } from "./Context";

const DisplayProducts = (props) => {
  let context = useContext(CartContext);

  let result = context.data.item.some((item) => item.name === props.name);

  return (
    <div className="cart">
      <div>{props.name}</div>
      <div>{props.price}</div>
      <div>
        {result ? (
          <div>Added Successfully</div>
        ) : (
          <button
            onClick={() => {
              context.setData({
                item: [...context.data.item, { ...props, count: 1 }],
                count: context.data.count + 1,
              });
            }}
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default DisplayProducts;
