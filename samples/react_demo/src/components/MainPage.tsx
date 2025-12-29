import React, { Dispatch, SetStateAction, useState } from "react";
import { functionMap } from "./functionMap";
import "./MainPage.css";

interface MainPageProps {
  onSelectFunction: Dispatch<SetStateAction<keyof typeof functionMap | null>>;
}

type FunctionCategory = keyof typeof functionMap;

const MainPage: React.FC<MainPageProps> = ({ onSelectFunction }) => {
  const [selectedCategory, setSelectedCategory] = useState<
    FunctionCategory | ""
  >("");
  const [selectedFunction, setSelectedFunction] = useState<string>("");

  const handleCategorySelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const category = e.target.value as FunctionCategory;
    setSelectedCategory(category);
    setSelectedFunction("");
  };

  const handleFunctionSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const func = e.target.value;
    setSelectedFunction(func);
    if (func) {
      onSelectFunction(func as keyof typeof functionMap);
    }
  };

  return (
    <div className="main-page">
      <div className="title-container">
        <h1 className="main-title">Utility Functions</h1>
      </div>
      <div className="selector-container">
        {/* Category Selector */}
        <select
          className="category-selector"
          value={selectedCategory}
          onChange={handleCategorySelect}
        >
          <option value="" disabled>
            Select a category
          </option>
          {Object.keys(functionMap).map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        {/* Function Selector */}
        {selectedCategory && (
          <select
            className="function-selector"
            value={selectedFunction}
            onChange={handleFunctionSelect}
          >
            <option value="" disabled>
              Select a function
            </option>
            {Object.keys(functionMap[selectedCategory]).map((funcName) => (
              <option key={funcName} value={funcName}>
                {funcName}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
};

export default MainPage;
