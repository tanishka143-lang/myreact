import React from "react";

const App = () => {
  return (
    <>
      {" "}
      <div id="parent">
        <h1 id="child1">Hello</h1>
        <h2 id="child2">Tan</h2>
      </div>
      <div id="siblings">
        <h3 id="sibling1">Sibling 1</h3>
        <h4 id="sibling2">Sibling 2</h4>
      </div>
    </>
  );
};

export default App;
