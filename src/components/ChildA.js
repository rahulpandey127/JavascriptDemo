import React, { memo } from "react";

const ChildA = () => {
  console.log("ChildA Rendered");
  return <div>Child A</div>;
};

export default memo(ChildA);
