import { useState } from "react";
import { story } from "./data/story";
import Frame from "./components/Frame";
import Navbar from "./components/Navbar";
import FloatingElements from "./components/FloatingElements";
import Question from "./components/Question";
import FinalScreen from "./components/FinalScreen";

function App() {
  const [current, setCurrent] = useState(0);
  const [showQuestion, setShowQuestion] = useState(false);
  const [showFinal, setShowFinal] = useState(false);

  // 🔐 NEW STATE
  const [authorized, setAuthorized] = useState(false);
  const [input, setInput] = useState("");

  const PASSWORD = "loveyou"; // 💖 change this

  const handleLogin = () => {
    if (input === PASSWORD) {
      setAuthorized(true);
    } else {
      alert("Wrong password 😢");
    }
  };

  const replay = () => {
    setCurrent(0);
    setShowQuestion(false);
    setShowFinal(false);
  };

  // 🔐 LOGIN SCREEN
  if (!authorized) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-pink-200">
        <h1 className="text-3xl mb-4">Enter Secret Word ❤️</h1>
        <input
          type="password"
          className="p-2 rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={handleLogin}
          className="mt-3 px-4 py-2 bg-pink-500 text-white rounded"
        >
          Enter 💖
        </button>
      </div>
    );
  }

  // 🌍 YOUR ORIGINAL WEBSITE
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-pink-200 via-purple-200 to-pink-300 relative overflow-hidden">
      <FloatingElements />
      <Navbar />

      {!showQuestion && !showFinal && (
        <Frame
          image={story[current].image}
          text={story[current].text}
          onNext={() => {
            if (current === story.length - 1) {
              setShowQuestion(true);
            } else {
              setCurrent((p) => p + 1);
            }
          }}
        />
      )}

      {showQuestion && !showFinal && (
        <Question onYes={() => setShowFinal(true)} />
      )}

      {showFinal && <FinalScreen onReplay={replay} />}
    </div>
  );
}

export default App;