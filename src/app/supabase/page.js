"use client";

import { useEffect, useState } from "react";
// import { supabase } from "../../../lib/supabase/client";

export default function Page() {
  const [questions, setQuestions] = useState([]);
  const [inputText, setInputText] = useState("");
  
  // State that holds the word to be saved by useEffect
  const [submittedWord, setSubmittedWord] = useState("");

  // 1. Initial load useEffect: Fetches messages from Supabase
  useEffect(() => {
    async function fetchQuestions() {
      const { data, error } = await supabase.from("messages").select("*");
      if (data) setQuestions(data);
      if (error) console.error("Error fetching questions:", error);
    }

    fetchQuestions();
  }, []);


  useEffect(() => {
    if (!submittedWord.trim()) return;

    async function sendToDatabase() {
      const { data, error } = await supabase
        .from("messages")
        .insert([{ text: submittedWord }]) 
        .select();

      if (error) {
        console.error("Error saving to database:", error);
      } else if (data) {
        setQuestions((prev) => [...prev, ...data]); 
        setInputText(""); 
      }
    }

    sendToDatabase();
  }, [submittedWord]); 

  return (
    <div style={{ padding: "24px" }}>
      <h1>Quiz Questions</h1>

      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Type your word..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          style={{ padding: "8px", width: "250px" }}
        />


        <button
          onClick={() => setSubmittedWord(inputText)}
          style={{ padding: "8px 16px", cursor: "pointer" }}
        >
          Send to Database
        </button>
      </div>

      {questions.length === 0 ? (
        <p>No questions found.</p>
      ) : (
        <ul>
          {questions.map((q) => (
            <li key={q.id}>
              <strong>{q.title ?? q.text}</strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

