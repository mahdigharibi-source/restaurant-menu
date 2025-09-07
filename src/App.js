import React, { useState } from "react";
import data from "./data";
import Categories from "./Categories";
import Menu from "./Menu";
import './App.css'

function App() {
  const [category, setCategory] = useState("ALL");

  return (
    <div>
      <Categories setCategory={setCategory} />
      <Menu category={category} />
    </div>
  );
}

export default App;
