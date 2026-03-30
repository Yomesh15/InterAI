import React, { useState, useRef, useEffect } from "react";
import "../css/interview.css";
import scrollToTop from "../Function/scrollTo";
import { toast } from "react-toastify";
import AOS from "aos";
import "aos/dist/aos.css";

const mockQuestions = [
  "Tell me about yourself.",
  "What are your strengths and weaknesses?",
  "Explain React lifecycle methods.",
  "How do you handle errors in Node.js?",
  "Why do you want to work with our company?"
];

const Interview = () => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [started, setStarted] = useState(false);
  const [score, setScore] = useState(null);

  const handleNext = async () => {
    if (questionIndex + 1 < mockQuestions.length) {
      setQuestionIndex(questionIndex + 1);
      scrollToTop();
    } else {
      toast.success("Interview Completed!");
      
      try {
        const res = await fetch("http://localhost:2005/api/answer", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: "user123", answers }),
        });
        const data = await res.json();
        setScore(data.score);
        toast.info(`Your score: ${data.score}`);
      } catch (err) {
        console.error(err);
        toast.error("Failed to save answers.");
      }
    }
  };

  if (!started) {
    return (
      <div className="interview-page">
        <div className="interview-container">
          <h2 className="aii">AI Interview</h2>
          <p className="cb"> Click below to start your interview.</p>
          <button className="next-btn" onClick={() => setStarted(true)}>
            Start Interview
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="interview-page">
      <div className="interview-container">
        <h2>AI Interview</h2>
        <div className="question-box">
          <h3>Question {questionIndex + 1}:</h3>
          <p>{mockQuestions[questionIndex]}</p>
        </div>

        <div className="answer-box">
          <textarea
            placeholder="Type your answer here..."
            rows={4}
            value={answers[questionIndex] || ""}
            onChange={(e) => {
              const newAnswers = [...answers];
              newAnswers[questionIndex] = e.target.value;
              setAnswers(newAnswers);
            }}
          />
        </div>

        <button className="next-btn" onClick={handleNext}>
          {questionIndex + 1 === mockQuestions.length ? "Finish Interview" : "Next Question"}
        </button>

        {score !== null && <h3>Your Score: {score}</h3>}
      </div>
    </div>
  );
};

export default Interview;