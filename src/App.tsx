import Button from "./components/Button";
import Screen from "./components/Screen";
import { CalculatorProvider } from "./context/CalculatorContext";

function App() {
  const buttons = [
    { button: "(" },
    { button: ")" },
    { button: "AC" },
    { button: "<-" },
    { button: "7" },
    { button: "8" },
    { button: "9" },
    { button: "÷" },
    { button: "4" },
    { button: "5" },
    { button: "6" },
    { button: "×" },
    { button: "1" },
    { button: "2" },
    { button: "3" },
    { button: "-" },
    { button: "0" },
    { button: "." },
    { button: "=" },
    { button: "+" },
  ];

  return (
    <CalculatorProvider>
      <div className="calculator min-h-screen w-full flex items-start justify-center bg-li">
        <div className="calculator__container calc-container bg-gray-100 mt-12 p-6 rounded-xl shadow-lg grid grid-cols-2 gap-4">
          <Screen />
          <div className="calc-calculator__inputs keys ">
            {buttons.map((button) => {
              return <Button key={button.button} button={button.button} />;
            })}
          </div>
        </div>
      </div>
    </CalculatorProvider>
  );
}

export default App;
