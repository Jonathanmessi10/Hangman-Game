import { getAllCharacters } from "./MaskedTextUtility";

/**
 * 
 * @param {Text} The word to be guessed
 * @param {usedLetters} The array of letters that have been guessed so far
 * @returns   
 */


function MaskedText({ text, usedLetters }) {
    const letters = getAllCharacters(text, usedLetters).split('');
    return (
        <>
            {letters.map((letter, index) => (
                <span key={index} className="inline-block mx-1 text-2xl font-semibold mb-6 text-black">
                    {letter}
                </span>
            ))}

        </>
    )
}


export default MaskedText;