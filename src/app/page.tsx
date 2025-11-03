"use client";

import { useChat } from "@ai-sdk/react";
import { useState, useRef, useEffect } from "react";
import {
  PaperAirplaneIcon,
  UserCircleIcon,
  SparklesIcon,
  ChevronDownIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/solid";
import ReactMarkdown from "react-markdown";

function ToolAccordion({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="my-2">
      <button
        type="button"
        className="flex items-center gap-2 w-full px-3 py-2 bg-zinc-200 dark:bg-zinc-700 rounded hover:bg-zinc-300 dark:hover:bg-zinc-600 transition"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        {open ? (
          <ChevronDownIcon className="h-4 w-4 text-zinc-500" />
        ) : (
          <ChevronRightIcon className="h-4 w-4 text-zinc-500" />
        )}
        <span className="font-medium text-sm">{label}</span>
      </button>
      {open && (
        <div className="bg-zinc-100 dark:bg-zinc-900 rounded p-2 mt-1 text-xs overflow-x-auto border border-zinc-300 dark:border-zinc-700">
          {children}
        </div>
      )}
    </div>
  );
}

export default function Chat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat();
  const isLoading = status === "streaming";
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-900 dark:to-zinc-800 flex flex-col">
      <header className="w-full py-6 bg-blue-600 dark:bg-blue-800 shadow-lg flex items-center justify-center">
        <SparklesIcon className="h-8 w-8 text-yellow-300 mr-2" />
        <h1 className="text-2xl font-bold text-white tracking-wide">
          Talk to Database AI
        </h1>
      </header>
      <main className="flex-1 flex flex-col items-center px-2">
        <div className="w-full max-w-md flex-1 flex flex-col gap-4 py-8">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-end gap-2 ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {message.role === "assistant" && (
                <div className="flex-shrink-0">
                  <SparklesIcon className="h-8 w-8 text-blue-500 dark:text-blue-300" />
                </div>
              )}
              <div
                className={`rounded-2xl px-4 py-2 shadow-md max-w-[80%] whitespace-pre-wrap text-base
                  ${
                    message.role === "user"
                      ? "bg-blue-500 text-white rounded-br-none"
                      : "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-bl-none"
                  }
                `}
              >
                {message.parts.map((part, i) => {
                  if (part.type === "text") {
                    // If part.text is not a string, stringify it
                    return (
                      <div key={`${message.id}-${i}`}>
                        {typeof part.text === "string" ? (
                          <ReactMarkdown>{part.text}</ReactMarkdown>
                        ) : (
                          <pre>{JSON.stringify(part.text, null, 2)}</pre>
                        )}
                      </div>
                    );
                  }
                  if (part.type === "tool-db" || part.type === "tool-schema") {
                    return (
                      <ToolAccordion
                        key={`${message.id}-${i}`}
                        label={
                          part.type === "tool-db"
                            ? "Show DB Tool Output"
                            : "Show Schema Tool Output"
                        }
                      >
                        <pre>{JSON.stringify(part.input, null, 2)}</pre>
                      </ToolAccordion>
                    );
                  }
                  return null;
                })}
              </div>
              {message.role === "user" && (
                <div className="flex-shrink-0">
                  <UserCircleIcon className="h-8 w-8 text-zinc-400 dark:text-zinc-200" />
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        {isLoading && (
          <div className="w-full max-w-md flex justify-center mb-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500" />
          </div>
        )}
      </main>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (input.trim() === "") return;
          sendMessage({ text: input });
          setInput("");
        }}
        className="w-full max-w-md mx-auto flex items-center gap-2 px-2 pb-8"
      >
        <input
          className="flex-1 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-full px-4 py-3 shadow focus:outline-none focus:ring-2 focus:ring-blue-400 text-base"
          value={input}
          placeholder="Type your message..."
          onChange={(e) => setInput(e.currentTarget.value)}
          disabled={isLoading}
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white rounded-full p-3 shadow transition disabled:opacity-50"
          disabled={isLoading || input.trim() === ""}
          aria-label="Send"
        >
          <PaperAirplaneIcon className="h-5 w-5" />
        </button>
      </form>
    </div>
  );
}
