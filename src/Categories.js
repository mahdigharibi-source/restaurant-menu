import React, { useState } from "react";
import data from "./data";

const Categories = ({ setCategory, category }) => {

  const result = ["ALL", ...new Set(data.map((item) => item.category))];
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [active, setActive] = useState(false)

  const categoryHandler = (item) => {
  
    setActiveCategory(item); // استایل
    setCategory(item);       // ارسال به والد
    
    
    }
    
  

  return (
    <div className="btn-container">
      {result.map((item, index) => (
        <button
          key={index}
          type="button"
          className={item === activeCategory ? "filter-btn highlight" : "filter-btn"}
          onClick={() => categoryHandler(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default Categories;
