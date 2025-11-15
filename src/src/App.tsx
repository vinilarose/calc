import React, { useState, useEffect } from 'react';
import { Calculator, Delete, Divide, Minus, Plus, X } from 'lucide-react';

const CalculatorApp: React.FC = () => {
  const [display, setDisplay] = useState<string>('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState<boolean>(false);

  const inputNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const toggleSign = () => {
    const value = parseFloat(display);
    setDisplay(String(-value));
  };

  const percentage = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key >= '0' && event.key <= '9') {
        inputNumber(event.key);
      } else if (event.key === '.') {
        inputDecimal();
      } else if (event.key === '+') {
        performOperation('+');
      } else if (event.key === '-') {
        performOperation('-');
      } else if (event.key === '*') {
        performOperation('×');
      } else if (event.key === '/') {
        event.preventDefault();
        performOperation('÷');
      } else if (event.key === 'Enter' || event.key === '=') {
        handleEquals();
      } else if (event.key === 'Escape') {
        clear();
      } else if (event.key === '%') {
        percentage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [display, previousValue, operation, waitingForOperand]);

  const Button: React.FC<{
    onClick: () => void;
    className?: string;
    children: React.ReactNode;
  }> = ({ onClick, className = '', children }) => (
    <button
      onClick={onClick}
      className={`flex items-center justify-center rounded-full text-xl font-medium transition-all duration-200 active:scale-95 ${className}`}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-sm">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-indigo-100 p-3 rounded-full">
            <Calculator className="text-indigo-600 w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 ml-3">Calculator</h1>
        </div>
        
        <div className="bg-gray-50 rounded-2xl p-5 mb-6 shadow-inner">
          <div className="text-right text-4xl font-bold text-gray-800 overflow-hidden">
            {display}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          <Button onClick={clear} className="bg-gray-200 hover:bg-gray-300 text-gray-800 h-16">
            AC
          </Button>
          <Button onClick={toggleSign} className="bg-gray-200 hover:bg-gray-300 text-gray-800 h-16">
            +/-
          </Button>
          <Button onClick={percentage} className="bg-gray-200 hover:bg-gray-300 text-gray-800 h-16">
            %
          </Button>
          <Button 
            onClick={() => performOperation('÷')} 
            className="bg-indigo-500 hover:bg-indigo-600 text-white h-16"
          >
            <Divide className="w-6 h-6" />
          </Button>

          <Button onClick={() => inputNumber('7')} className="bg-gray-100 hover:bg-gray-200 text-gray-800 h-16">
            7
          </Button>
          <Button onClick={() => inputNumber('8')} className="bg-gray-100 hover:bg-gray-200 text-gray-800 h-16">
            8
          </Button>
          <Button onClick={() => inputNumber('9')} className="bg-gray-100 hover:bg-gray-200 text-gray-800 h-16">
            9
          </Button>
          <Button 
            onClick={() => performOperation('×')} 
            className="bg-indigo-500 hover:bg-indigo-600 text-white h-16"
          >
            <X className="w-6 h-6" />
          </Button>

          <Button onClick={() => inputNumber('4')} className="bg-gray-100 hover:bg-gray-200 text-gray-800 h-16">
            4
          </Button>
          <Button onClick={() => inputNumber('5')} className="bg-gray-100 hover:bg-gray-200 text-gray-800 h-16">
            5
          </Button>
          <Button onClick={() => inputNumber('6')} className="bg-gray-100 hover:bg-gray-200 text-gray-800 h-16">
            6
          </Button>
          <Button 
            onClick={() => performOperation('-')} 
            className="bg-indigo-500 hover:bg-indigo-600 text-white h-16"
          >
            <Minus className="w-6 h-6" />
          </Button>

          <Button onClick={() => inputNumber('1')} className="bg-gray-100 hover:bg-gray-200 text-gray-800 h-16">
            1
          </Button>
          <Button onClick={() => inputNumber('2')} className="bg-gray-100 hover:bg-gray-200 text-gray-800 h-16">
            2
          </Button>
          <Button onClick={() => inputNumber('3')} className="bg-gray-100 hover:bg-gray-200 text-gray-800 h-16">
            3
          </Button>
          <Button 
            onClick={() => performOperation('+')} 
            className="bg-indigo-500 hover:bg-indigo-600 text-white h-16"
          >
            <Plus className="w-6 h-6" />
          </Button>

          <Button onClick={() => inputNumber('0')} className="bg-gray-100 hover:bg-gray-200 text-gray-800 h-16 col-span-2">
            0
          </Button>
          <Button onClick={inputDecimal} className="bg-gray-100 hover:bg-gray-200 text-gray-800 h-16">
            .
          </Button>
          <Button 
            onClick={handleEquals} 
            className="bg-indigo-500 hover:bg-indigo-600 text-white h-16"
          >
            =
          </Button>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Supports keyboard input: 0-9, +, -, *, /, Enter, Escape</p>
        </div>
      </div>
    </div>
  );
};

export default CalculatorApp;
