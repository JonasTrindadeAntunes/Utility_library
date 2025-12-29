import React, { useState } from "react";
import MainPage from "./components/MainPage";
import FunctionLoader from "./components/functions/FunctionLoader";
import { functionMap } from "./components/functionMap";

const App: React.FC = () => {
  const [selectedFunctionName, setSelectedFunctionName] = useState<
    keyof typeof functionMap | null
  >(null);

  return (
    <div>
      {!selectedFunctionName ? (
        <MainPage onSelectFunction={setSelectedFunctionName} />
      ) : (
        <div>
          {/* <button onClick={() => setSelectedFunctionName(null)}>Back</button> */}
          <FunctionLoader selectedFunctionName={selectedFunctionName} />
        </div>
      )}
    </div>
  );
};

export default App;
