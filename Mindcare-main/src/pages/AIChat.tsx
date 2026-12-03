import React, { useState } from "react";
import { Bot, User, Send, Shield } from "lucide-react"; // adjust this based on your icon usage
import AnimatedSection from "../components/AnimatedSection"; // replace with actual import

const quickPrompts = ["I feel anxious", "I need motivation", "I’m feeling low"];
const features = [
  {
    title: "24/7 Availability",
    description: "Get support any time of day or night.",
    icon: Bot,
  },
  {
    title: "Personalized Responses",
    description: "Tailored support based on your input.",
    icon: User,
  },
];

const formatTime = (timestamp: number) =>
  new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

const LlamaChat = () => {
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const newMessage = {
      id: Date.now(),
      type: "user",
      content: inputMessage,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputMessage("");
    setIsTyping(true);

    const responseMessage = {
      id: Date.now() + 1,
      type: "bot",
      content: "",
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, responseMessage]);

    const response = await fetch("http://localhost:5051/api/ai-chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt: newMessage.content }),
    });

    const reader = response.body?.getReader();
    const decoder = new TextDecoder("utf-8");

    if (!reader) {
      setIsTyping(false);
      return;
    }

    let botResponse = "";
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value, { stream: true });

      // Remove 'data: ' prefix if present
      const cleanedChunk = chunk.replace(/^data:\s*/gm, "");
      if (cleanedChunk.includes("[DONE]")) break;

      botResponse += cleanedChunk;

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === responseMessage.id
            ? { ...msg, content: botResponse }
            : msg,
        ),
      );
    }

    setIsTyping(false);
  };

  const handleQuickPrompt = (prompt: string) => {
    setInputMessage(prompt);
    handleSendMessage();
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              AI Chat Support
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your compassionate AI companion is available 24/7 to provide
              support, coping strategies, and guidance for your mental health
              journey.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Chat Interface */}
          <div className="lg:col-span-3">
            <AnimatedSection delay={100}>
              <div className="bg-white rounded-xl shadow-sm flex flex-col h-[600px]">
                {/* Chat Header */}
                <div className="flex items-center p-6 border-b border-gray-200">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <Bot className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">AI Companion</h3>
                    <p className="text-sm text-green-600">
                      Online • Always here for you
                    </p>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`flex items-start max-w-3xl ${
                          message.type === "user"
                            ? "flex-row-reverse"
                            : "flex-row"
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            message.type === "user"
                              ? "bg-blue-600 ml-3"
                              : "bg-blue-100 mr-3"
                          }`}
                        >
                          {message.type === "user" ? (
                            <User className="h-4 w-4 text-white" />
                          ) : (
                            <Bot className="h-4 w-4 text-blue-600" />
                          )}
                        </div>
                        <div
                          className={`px-4 py-3 rounded-2xl ${
                            message.type === "user"
                              ? "bg-blue-600 text-white"
                              : "bg-gray-100 text-gray-900"
                          }`}
                        >
                          <p className="text-sm leading-relaxed">
                            {message.content}
                          </p>
                          <p
                            className={`text-xs mt-2 ${
                              message.type === "user"
                                ? "text-blue-100"
                                : "text-gray-500"
                            }`}
                          >
                            {formatTime(message.timestamp)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="flex items-start">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                          <Bot className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.1s" }}
                            ></div>
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Quick Prompts */}
                <div className="px-6 py-3 border-t border-gray-200">
                  <div className="flex flex-wrap gap-2">
                    {quickPrompts.map((prompt, index) => (
                      <button
                        key={index}
                        onClick={() => handleQuickPrompt(prompt)}
                        className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input */}
                <div className="p-6 border-t border-gray-200">
                  <div className="flex items-center space-x-4">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={(e) =>
                        e.key === "Enter" && handleSendMessage()
                      }
                      placeholder="Type your message here..."
                      className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!inputMessage.trim()}
                      className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Sidebar remains unchanged */}
          <div className="space-y-6">
            {/* Features */}
            <AnimatedSection delay={200}>
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  AI Features
                </h3>
                <div className="space-y-4">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <feature.icon className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-gray-900 text-sm">
                          {feature.title}
                        </h4>
                        <p className="text-xs text-gray-600">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Safety Notice and Quick Actions stay the same */}
            <AnimatedSection delay={300}>
              <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
                <Shield className="h-8 w-8 text-yellow-600 mb-4" />
                <h3 className="text-lg font-semibold text-yellow-900 mb-3">
                  Important Notice
                </h3>
                <p className="text-sm text-yellow-800 leading-relaxed">
                  This AI is designed to provide support and coping strategies,
                  but it's not a replacement for professional mental health
                  care. If you're experiencing a crisis, please contact a mental
                  health professional or crisis hotline immediately.
                </p>
                <div className="mt-4">
                  <button className="text-sm text-yellow-700 hover:text-yellow-800 underline">
                    Crisis Resources →
                  </button>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={400}>
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <button className="w-full text-left p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                    <div className="font-medium text-blue-900 text-sm">
                      Breathing Exercise
                    </div>
                    <div className="text-xs text-blue-600">
                      5-minute guided session
                    </div>
                  </button>
                  <button className="w-full text-left p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                    <div className="font-medium text-green-900 text-sm">
                      Mood Check-in
                    </div>
                    <div className="text-xs text-green-600">
                      Quick emotional assessment
                    </div>
                  </button>
                  <button className="w-full text-left p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
                    <div className="font-medium text-purple-900 text-sm">
                      Coping Strategies
                    </div>
                    <div className="text-xs text-purple-600">
                      Personalized techniques
                    </div>
                  </button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LlamaChat;
