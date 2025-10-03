import React, { useRef } from "react";
import { useState } from "react";
import data from "../assets/data.js"

const Quiz = () => {

    const [index, setIndex] = useState(0);
    const [question,setQuestion] = useState(data[index]);
    const [lock,setLock] = useState(false);
    // State to lock the options once user clicks on any option
    const [score,setScore] = useState(0);
    // State to maintain score

    const option1 = useRef(null);
    const option2 = useRef(null);   
    const option3 = useRef(null);
    const option4 = useRef(null);

    const option = [option1,option2,option3,option4];
    // Array to store all the options references

    const [result,setResult] = useState(false);
    // State to show result once all the questions are answered


    // Function to reset the quiz
    // Resetting all the states to initial values

    const reset=()=>{
        setIndex(0);
        setQuestion(data[0]);
        setLock(false);
        setScore(0);
        setResult(false);
    }


    // Function to check answer
    // element is the option clicked by user
    // ans is the option number clicked by user
    const chechAns = (element,ans) =>
    {
        // Here question.ans is the correct answer
        // ans is the option clicked by user
        if(lock===false)
        {
            if(question.ans === ans)
            {
                element.classList.add("bg-green-100");
                setLock(true);
                setScore(score+1);
            }
            else{
                element.classList.add("bg-red-100");
                setLock(true);
                option[question.ans - 1].current.classList.add("bg-green-100");
            }
        }
    }

    // Function to go to next question
    // If its the last question then show result
    // If user has not clicked any option then do not go to next question
    // If user has clicked an option then go to next question and unlock the options
    // Also reset the background color of options for the answer as the functionalities is continuing to the next question also.
    const nextQuestion = () =>
    {
        if(index === data.length - 1)
        {
            setResult(true);
            return 0;
        }
        if(lock==true)
        {
            setIndex(index+1);
            setQuestion(data[index+1]);
            setLock(false);
            // Resetting the background color of options for the answer as the functionalities is continuin to the next question also.
            option.map(option =>{
                option.current.classList.remove("bg-green-100");
                option.current.classList.remove("bg-red-100");
                return null;
            })
        }
    }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-100 to-blue-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">
          Quiz App
        </h1>
        <hr className="mb-6" />
        {/* {result && <h2 className="text-2xl font-semibold text-center text-gray-700 mb-4">Your Score is {score} / {data.length}</h2>} */}
        {result? <>
            <h1 className="text-2xl font-bold mb-2 text-center">You Scored <span className=" text-green-700"> ( {score} / {data.length} )</span></h1>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition " onClick={reset}>Reset</button>
        </>:<>
        {/* Question */}
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          {index+1} . {question.question}
        </h2>

        {/* Options */}
        <ul className="space-y-3 mb-6">
          <li ref={option1} className="cursor-pointer p-3 rounded-lg border border-gray-300 hover:bg-blue-100 transition" onClick={(e) => chechAns(e.target,1)}>
            {question.option1}
          </li>
          <li ref={option2} className="cursor-pointer p-3 rounded-lg border border-gray-300 hover:bg-blue-100 transition" onClick={(e) => chechAns(e.target,2)}>
            {question.option2}
          </li>
          <li ref={option3} className="cursor-pointer p-3 rounded-lg border border-gray-300 hover:bg-blue-100 transition" onClick={(e) => chechAns(e.target,3)}>
            {  question.option3 }
          </li>
          <li ref={option4} className="cursor-pointer p-3 rounded-lg border border-gray-300 hover:bg-blue-100 transition" onClick={(e) => chechAns(e.target,4)}>
            {question.option4}
          </li>
        </ul>

        {/* Next Button */}
        <div className="flex justify-between items-center">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition" onClick={nextQuestion}>
            Next
          </button>
          <p className="text-gray-500 text-sm">{index+1} of {data.length} Questions</p>
        </div>
        </>}
        
      </div>
    </div>
  );
};

export default Quiz;
