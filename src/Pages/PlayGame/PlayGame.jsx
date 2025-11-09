import { Link, useLocation } from "react-router-dom";
import MaskedText from "../../components/MaskedText/MaskedText";
import LetterButtons from "../../components/LetterButtons/LetterButton";
import { useState, useEffect } from "react";
import HangMan from "../../components/HangMan/HangMan";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function PlayGame() {
  const [usedLetters, setUsedLetters] = useState([]);
  const [step, setStep] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [hasWon, setHasWon] = useState(false);

  const location = useLocation();
  const wordSelected = location.state?.wordSelected?.toUpperCase() || "";

  // Handle button clicks
  const handleLetterClick = (letter) => {
    if (gameOver) return; // prevent clicks after game ends

    const newUsedLetters = [...usedLetters, letter];
    setUsedLetters(newUsedLetters);

    if (wordSelected.includes(letter)) {
      console.log("correct");
    } else {
      console.log("incorrect");
      setStep((prev) => prev + 1);
    }
  };

  // Check for win or loss
  useEffect(() => {
    if (!wordSelected) return;

    // Win if all unique letters are guessed
    const allLetters = new Set(wordSelected.split(""));
    const guessed = usedLetters.filter((l) => allLetters.has(l));
    if (guessed.length === allLetters.size) {
      setGameOver(true);
      setHasWon(true);
      toast.success("🎉 You Won!", { position: "top-center" });
    }

    // Lose if 8 wrong attempts (images length)
    if (step >= 7 && !hasWon) {
      setGameOver(true);
      toast.error(`💀 You Lost! The word was "${wordSelected}".`, {
        position: "top-center",
      });
    }
  }, [usedLetters, step]);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-2 text-black-700">Play Game</h1>
      <MaskedText  text={wordSelected} usedLetters={usedLetters} />
      <hr />

      <div className="flex justify-between items-center">
        <div className="basis-2/4">
          <LetterButtons
            text={wordSelected}
            usedLetters={usedLetters}
            onLetterClick={handleLetterClick}
            disabled={gameOver} // 🔒 disable after win/loss
          />
        </div>

        <div className="basis-2/4 flex justify-center items-center">
          <HangMan step={step} />
        </div>
      </div>

      <hr />
      <Link to={"/start"} className="text-blue-600 underline hover:text-blue-700">
        Start Game
      </Link>

      <ToastContainer position="bottom-center" />
    </div>
  );
}

export default PlayGame;
