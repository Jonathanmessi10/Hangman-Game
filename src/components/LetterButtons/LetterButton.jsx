const Alphabets = new Array(26).fill('').map((_, idx) => String.fromCharCode(65 + idx));

function LetterButtons({ text, usedLetters, onLetterClick, disabled }) {
  const originalCharacters = new Set(text.toUpperCase().split(''));
  const selectedLetters = new Set(usedLetters.join('').toUpperCase().split(''));

  const buttonStyle = (letter) => {
    if (selectedLetters.has(letter)) {
      return originalCharacters.has(letter)
        ? "bg-green-600 border-green-700 hover:bg-green-700 cursor-not-allowed text-white"
        : "bg-red-600 border-red-700 hover:bg-red-700 cursor-not-allowed  border-black border-2 text-white";
    } else {
      return "bg-blue-600 border-blue-700 hover:bg-blue-700 text-white";
    }
  };

  const handleClick = (event) => {
    const character = event.target.value;
    if (!disabled) onLetterClick?.(character);
  };

  return (
    <>
      {Alphabets.map((letter) => (
        <button
          key={`button-${letter}`}
          value={letter}
          disabled={disabled || selectedLetters.has(letter)} // 🔒 lock after game ends
          onClick={handleClick}
          className={`h-12 w-12 m-1 rounded-md focus:outline-none ${buttonStyle(letter)} text-white`}
        >
          {letter}
        </button>
      ))}
    </>
  );
}

export default LetterButtons;
