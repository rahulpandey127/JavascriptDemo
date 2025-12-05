import { useReducer } from "react";
import DisplayProducts from "./DisplayProducts";
let reducer = (state, action) => {
  switch (action.type) {
    case "Add":
      return state + 1;
    case "Sub":
      return state - 1;
    case "Mul":
      return state * 2;
    default:
      return state;
  }
};
const Products = () => {
  let [initial, dispatch] = useReducer(reducer, 0);
  return (
    <div className="display">
      <div className="proheader">Products</div>
      <div className="cartBox">
        <DisplayProducts name="Apple iPhone" price="26000" />
        <DisplayProducts name="Sumsung TV" price="156000" />
        <DisplayProducts name="HP Laptop" price="70000" />
        <DisplayProducts name="OnePlus 10" price="46000" />
        <DisplayProducts name="Realme 8" price="18000" />
      </div>
    </div>
  );
};

export default Products;
