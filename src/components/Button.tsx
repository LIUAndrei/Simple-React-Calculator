import { useCalculator } from "../context/CalculatorContext";

const Button = ({ button }: { button: string }) => {
  const { appendValue, clear, calculate, setOperand, backspace } =
    useCalculator();

  const buttonIsNumeric = !isNaN(Number(button));

  let bgColor;

  switch (true) {
    case buttonIsNumeric:
      bgColor = "bg-red-200";
      break;
    case button === "=":
      bgColor = "bg-blue-400";
      break;
    default:
      bgColor = "bg-gray-200";
  }

  const handleClick = () => {
    switch (true) {
      case buttonIsNumeric ||
        button === "." ||
        button === "(" ||
        button === ")":
        return appendValue(button);
      case button === "AC":
        return clear();
      case button === "<-":
        return backspace();
      case button === "=":
        return calculate();
      default:
        return setOperand(button);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`w-20 h-10 flex justify-center items-center rounded-full opacity-90 hover:opacity-100 hover:cursor-pointer ${bgColor}`}
    >
      {button}
    </button>
  );
};

export default Button;
