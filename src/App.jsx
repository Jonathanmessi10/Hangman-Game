
import { Routes, Route } from "react-router-dom";
import TextInputFormContainer from "./components/TextInputForm/TextInputFormContainer";
import PlayGame from "./Pages/PlayGame/PlayGame";
import StartGame from "./Pages/StartGame/StartGame";


function App() {
  return (
          <div className="min-h-screen flex justify-center items-center bg-indigo-200">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-3xl text-center">
        <Routes>
          <Route path="/play" element={<PlayGame />} />
          <Route path="/start" element={<StartGame />} />
          <Route path="/*" element={<div>Not Found</div>} />
        </Routes>
      </div>
    </div>
  )
}

export default App;
