import React from "react";
import Counter from "./components/Counter";
import TodoList from "./components/TodoList";
import "./styles/App.css";

function App() {
  return (
    <div className="App">
      <h1>React Todo + Counter Project</h1>
      <Counter />
      <TodoList />
    </div>
  );
}

export default App;
