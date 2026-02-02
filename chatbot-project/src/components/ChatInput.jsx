import { useState,} from 'react'
import {Chatbot} from 'supersimpledev'
import './ChatInput.css'


export function ChatInput({ chatMessages, setChatMessages }) {
        const [inputText, setInputText] = useState("");
        const [isLoading, setIsLoading] = useState(false);

        async function sendMessage() {
          if (inputText === "" || isLoading) return;

          setIsLoading(true);

          const newMessages = [
            ...chatMessages,
            { id: crypto.randomUUID(), message: inputText, sender: "user" }
          ];

          setChatMessages([
            ...newMessages,
            { id: crypto.randomUUID(), message: "Loading...", sender: "robot" }
          ]);

          setInputText("");

          const response = await Chatbot.getResponse(inputText);

          setChatMessages([
            ...newMessages,
            { id: crypto.randomUUID(), message: response, sender: "robot" }
          ]);

          setIsLoading(false);
        }

        return (
          <div className="chat-input-container">
            <input
              className="chat-input"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              disabled={isLoading}
              placeholder="Send a message"
            />
            <button
              className="send-button"
              onClick={sendMessage}
              disabled={isLoading}
            >
              {isLoading ? "Loading..." : "Send"}
            </button>
          </div>
        );
      }