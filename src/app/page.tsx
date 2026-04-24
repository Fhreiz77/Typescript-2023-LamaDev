import Child from "@/components/childrenParent/Child";
import Parent from "@/components/childrenParent/Parent";
import React from "react";

const ChildrenPropExample = () => {
  return (
    <div>
      <Parent>
        <Child />
      </Parent>
    </div>
  );
};

export default ChildrenPropExample;
