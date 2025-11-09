export function getAllCharacters(word, usedLetters) {
    //this function will return a string with the guessed letters revealed and the unguessed letters as underscores
    usedLetters = usedLetters.map(letter => letter.toUpperCase());
    const guessedLetters = new Set(usedLetters);
    const characters = word.toUpperCase().split('').map(char => {
        if (guessedLetters.has(char)) {
            return char;
        }
        return "_";
    }
    );
    return characters.join('');
}

