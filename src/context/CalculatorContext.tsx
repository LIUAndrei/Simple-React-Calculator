import { createContext, useContext, useState, type ReactNode } from "react";
import { evaluate } from "mathjs";

interface CalculatorContextType {
  calcIsActive: boolean;
  currentValue: string;
  equalsValue: string;
  currentCalculationArray: string[];
  backspace: () => void;
  calculate: () => void;
  appendValue: (value: string) => void;
  clear: () => void;
  setOperand: (value: string) => void;
}

const CalculatorContext = createContext<CalculatorContextType | undefined>(
  undefined
);

export const CalculatorProvider = ({ children }: { children: ReactNode }) => {
  const [calcIsActive, setCalcIsActive] = useState(true);
  const [currentValue, setCurrentValue] = useState("0");
  const [equalsValue, setEqualsValue] = useState("");
  const [currentCalculationArray, setCurrentCalculationArray] = useState<
    string[]
  >([]);

  const appendValue = (value: string) => {
    if (!calcIsActive) return;
    if (currentValue === "0" && value === ".") {
      setCurrentValue("0.");
    } else {
      setCurrentValue((prev) => (prev === "0" ? value : prev + value));
    }
  };

  const calculate = () => {
    const currentCalculationString = `${currentCalculationArray.join(
      " "
    )} ${currentValue}`;
    const result = evaluate(currentCalculationString);
    setEqualsValue(result);
    setCalcIsActive(false);
  };

  const backspace = () => {
    if (!calcIsActive || currentValue === "0") return;
    setCurrentValue((prevValue) =>
      prevValue.length === 1 ? "0" : prevValue.slice(0, -1)
    );
  };

  const clear = () => {
    setCurrentValue("0");
    setEqualsValue("");
    setCurrentCalculationArray([]);
    setCalcIsActive(true);
  };

  const setOperand = (value: string) => {
    if (!calcIsActive) return;
    let operand = value;
    if (operand === "×") {
      operand = "*";
    }
    if (operand === "÷") {
      operand = "/";
    }
    setCurrentCalculationArray((prevCalculationArray) => {
      return [...prevCalculationArray, currentValue, operand];
    });
    setCurrentValue("0");
  };

  const contextStoreValue = {
    calcIsActive,
    currentValue,
    equalsValue,
    currentCalculationArray,
    backspace,
    appendValue,
    calculate,
    clear,
    setOperand,
  };

  return (
    <CalculatorContext.Provider value={contextStoreValue}>
      {children}
    </CalculatorContext.Provider>
  );
};

export const useCalculator = () => {
  const context = useContext(CalculatorContext);
  if (!context)
    throw new Error("useContext must be used within context provider");
  return context;
};
