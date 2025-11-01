import { useCalculator } from "../context/CalculatorContext";

const Screen = () => {
  const { currentValue, currentCalculationArray, equalsValue } =
    useCalculator();
  const currentCalculationString = currentCalculationArray.join(" ");

  return (
    <div className="calc-calculator__screen  flex flex-col justify-end items-end bg-gray-200 rounded-lg p-4 text-right">
      <div className="text-gray-500 text-sm">{`${currentCalculationString} ${currentValue}`}</div>
      <div className="text-4xl font-semibold text-gray-800">{equalsValue}</div>
    </div>
  );
};

export default Screen;
