import { useReducer } from "react";
const reducer = (state, action) => {
  switch (action) {
    case "Inc":
      return state + 1;
    case "Dec":
      return state - 1;
    default:
      return state;
  }
};
const useCustom = (initial) => {
  let [state, dispatch] = useReducer(reducer, initial);
  return [state, dispatch];
};

export default useCustom;
