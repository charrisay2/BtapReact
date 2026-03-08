import { useEffect, useRef, useState } from "react";
import "./TypingTest.css";

const SAMPLE_TEXT =
  "This endpoint gets you a personalized Donald Trump quote based upon the input that you give it.";

export default function TypingTest() {
  const [userInput, setUserInput] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const intervalRef = useRef(null);
  const inputRef = useRef(null);

  // Start timer when user starts typing
  useEffect(() => {
    if (userInput.length === 1 && !isRunning && !isFinished) {
      setIsRunning(true);
    }
  }, [userInput, isRunning, isFinished]);

  // Timer
  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev + 0.01);
    }, 10);

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  // Check finish
  useEffect(() => {
    if (userInput === SAMPLE_TEXT) {
      setIsFinished(true);
      setIsRunning(false);
      clearInterval(intervalRef.current);
    }
  }, [userInput]);

  const handleChange = (e) => {
    const value = e.target.value.slice(0, SAMPLE_TEXT.length);
    setUserInput(value);
  };

  const handleReset = () => {
    setUserInput("");
    setSeconds(0);
    setIsRunning(false);
    setIsFinished(false);
    clearInterval(intervalRef.current);
    inputRef.current?.focus();
  };

  const renderSampleText = () =>
    SAMPLE_TEXT.split("").map((char, index) => {
      let className = "";

      if (index < userInput.length) {
        className = char === userInput[index] ? "correct" : "incorrect";
      }

      return (
        <span key={index} className={className}>
          {char}
        </span>
      );
    });

  return (
    <>
      <h1>Typing Test</h1>

      <div>{renderSampleText()}</div>

      <textarea
        ref={inputRef}
        rows={3}
        value={userInput}
        onChange={handleChange}
        placeholder="Start typing..."
        disabled={isFinished}
      />

      <p>Time: {seconds.toFixed(2)}</p>
      <p>Text length: {userInput.length}</p>

      {isFinished && <p>FINISH!</p>}

      <button onClick={handleReset}>Reset</button>
    </>
  );
}