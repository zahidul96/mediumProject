import React, { useState } from "react";
import { GoogleGenAI } from "@google/genai";

const AiChatBot = () => {
  const [input, setInput] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const apiKey = process.env.REACT_APP_GEMINI_API_KEY;
  const client = new GoogleGenAI({ apiKey });

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", parts: [{ text: input }] };
    setChatHistory((prev) => [...prev, { role: "user", text: input }]);
    setLoading(true);
    setInput("");

    try {
      const response = await client.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          ...chatHistory.map((msg) => ({
            role: msg.role,
            parts: [{ text: msg.text }],
          })),
          userMessage,
        ],
      });

      const aiText = response.candidates[0].content.parts[0].text;
      setChatHistory((prev) => [
        ...prev,
        { role: "model", text: aiText },
      ]);
    } catch (error) {
      console.error("Chat Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>AI Assistant</h2>
      <div
        style={{
          border: "1px solid #ccc",
          height: "400px",
          overflowY: "scroll",
          padding: "10px 15px",
          marginBottom: "10px",
        }}
      >
        {chatHistory.map((msg, i) => (
          <div
            key={i}
            style={{
              textAlign: msg.role === "user" ? "right" : "left",
              margin: "15px 0",
            }}
          >
            <span
              style={{
                background: msg.role === "user" ? "#007bff" : "#eee",
                color: msg.role === "user" ? "white" : "black",
                padding: "10px 15px",
                borderRadius: "10px",
                margin: "5px 0",
                display: "inline-block",
                whiteSpace: "pre-wrap",
                maxWidth: "80%",
                wordBreak: "break-word",
              }}
            >
              {msg.text}
            </span>
          </div>
        ))}
        {loading && <p>Thinking...</p>}
      </div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyUp={(e) => e.key === "Enter" && handleSend()}
        placeholder="Ask me anything..."
        style={{ width: "80%", padding: "10px" }}
      />
      <button onClick={handleSend} style={{ padding: "10px", width: "18%" }}>
        Send
      </button>
    </div>
  );
};
export default AiChatBot;
