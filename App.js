/**
 * <div id="parent">
 *      <div id="child1">
 *          <h1>Inside h1</h1>
 *          <h1>Inside h2</h1>
 *      </div>
 *      <div id="child2">
 *          <h1>Inside h1</h1>
 *          <h1>Inside h2</h1>
 *      </div>
 * </div>
 *
 */
const parent = React.createElement("div", { id: "parent" }, [
  React.createElement(
    "div",
    {
      id: "child1", //neeed to create h1
    },
    [
      React.createElement("h1", {}, "Inside h1"),
      React.createElement("h1", {}, "Inside h2"),
    ],
  ),
  React.createElement(
    "div",
    {
      id: "child2", //neeed to create h1
    },
    [
      React.createElement("h1", {}, "Inside h1"),
      React.createElement("h1", {}, "Inside h2"),
    ],
  ),
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
const heading = React.createElement("h1", { id: "heading" }, "Hello World");
console.log(parent);
root.render(parent);
