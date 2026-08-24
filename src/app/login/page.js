"use client";

import { useState } from "react";
// import { supabase } from "../../../lib/supabase/client";
import { useRouter } from 'next/navigation'; // Hook imported here

export default function LoginPage() {
  const router = useRouter(); 
  
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const userLengthValid = username.trim().length >= 4;
  const lengthValid = password.length >= 8;
  const upperCase = /[A-Z]/.test(password);
  const lowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  
  const isPasswordStrong = lengthValid && upperCase && lowerCase && hasNumber;

  const getEmail = (name) => {
    return `${name.trim().toLowerCase()}@myapp.internal`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!username || !password) {
      setError("Please fill out both name and password.");
      return;
    }

    if (!userLengthValid) {
      setError("Username must be at least 4 characters.");
      return;
    }

    if (!isPasswordStrong) {
      setError("Please meet all password requirements.");
      return;
    }

    const email = getEmail(username);

    if (isSignUp) {
      const { data: existingUser } = await supabase
        .from("users")
        .select("*")
        .eq("email", email)
        .maybeSingle();

      if (existingUser) {
        setError("This username is already registered.");
        return;
      }

      const { error: insertError } = await supabase
        .from("users")
        .insert([{ username, email, password }]);

      if (insertError) {
        setError(insertError.message);
      } else {
        setMessage("Account created! You can now log in.");
        setIsSignUp(false);
        setPassword("");
      }
    } else {
      const { data, error: selectError } = await supabase
        .from("users")
        .select("*")
        .eq("email", email)
        .eq("password", password)
        .maybeSingle();

      if (selectError || !data) {
        setError("Invalid name or password.");
      } else {
        setMessage("logged in successfully")
        localStorage.setItem("username", data.username)
     
        router.push("/dashboard"); 
      }
    }
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setError("");
    setMessage("");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "320px" }}>
      <h2>{isSignUp ? "Register" : "Log In"}</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <br />
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your name"
          />
          {username && !userLengthValid && (
            <p style={{ color: "red", fontSize: "12px" }}>
              At least 4 characters required
            </p>
          )}
        </div>

        <br />

        <div>
          <label>Password:</label>
          <br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 8 characters"
          />

          {password && (
            <div style={{ fontSize: "12px", marginTop: "5px" }}>
              {!lengthValid && (
                <p style={{ color: "red" }}>• At least 8 characters</p>
              )}
              {!upperCase && (
                <p style={{ color: "red" }}>• At least 1 uppercase letter</p>
              )}
              {!lowerCase && (
                <p style={{ color: "red" }}>• At least 1 lowercase letter</p>
              )}
              {!hasNumber && (
                <p style={{ color: "red" }}>• At least 1 number</p>
              )}
              {isPasswordStrong && (
                <p style={{ color: "green" }}>✓ Strong Password</p>
              )}
            </div>
          )}
        </div>

        <br />

        <button type="submit">{isSignUp ? "Sign Up" : "Log In"}</button>
      </form>

      <br />

      <button type="button" onClick={toggleMode}>
        {isSignUp
          ? "Already have an account? Log In"
          : "Need an account? Register"}
      </button>
    </div>
  );
}
