import { Link, useNavigate } from "react-router-dom";
import TextInputFormContainer from "../../components/TextInputForm/TextInputFormContainer";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function StartGame() {
  const navigate = useNavigate();

  function handleSubmit(value) {
    // Prevent navigation if input is empty or only spaces
    if (!value || !value.trim()) {
      toast.error("⚠️ Please enter a word before starting the game!", {
        position: "top-center",
      });
      return; // Stop navigation
    }

    // Navigate only if valid word
    navigate("/play", { state: { wordSelected: value } });
  }

  return (
    <div className="flex flex-col items-center justify-center h-[300px]">
      <h1 className="text-3xl font-semibold mb-6 text-indigo-700">
        Start Game
      </h1>

      {/* Input Form */}
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md">
        <TextInputFormContainer onSubmit={handleSubmit} />
      </div>

      {/* Remove the direct Play link (prevents skipping input) */}
      {/* <Link to={"/play"}>Play Game</Link> */}

      <ToastContainer position="bottom-center" />
    </div>
  );
}

export default StartGame;
