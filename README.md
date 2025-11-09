# Hangman Game

This is a web-based Hangman game built with React, TailwindCSS, and Vite. The game allows users to guess a word or phrase by selecting letters. The goal is to guess the word before the Hangman is fully drawn.

---

## Features

- **Start Game**: Enter a word or phrase to start the game.
- **Masked Text**: Displays the word with unguessed letters masked as underscores.
- **Letter Buttons**: Select letters to guess the word.
- **Hangman Drawing**: Visual representation of incorrect guesses.
- **Win/Lose Conditions**: Alerts the user when they win or lose.
- **Responsive Design**: Works on both desktop and mobile devices.

---

## Screenshots

Here are 16 screenshots showcasing the app:

1. **Home Screen**: Start game interface.
2. **Input Validation**: Error message when no word is entered.
3. **Game Screen**: Masked word and letter buttons.
4. **Correct Guess**: Letter revealed in the word.
5. **Incorrect Guess**: Hangman progresses with each wrong guess.
6. **Game Over (Loss)**: Hangman fully drawn with the correct word displayed.
7. **Game Over (Win)**: All letters guessed correctly.
8. **Responsive Design**: Mobile view of the game.
9. **Toast Notifications**: Success and error messages.
10. **Letter Buttons Disabled**: After game ends.
11. **Navigation**: Return to the start screen.
12. **Hangman Drawing Progression**: Step-by-step drawing.
13. **Keyboard Interaction**: Letter buttons respond to clicks.
14. **Dynamic Styling**: Correct and incorrect guesses styled differently.
15. **Error Handling**: Prevents invalid input.
16. **Dark Mode Support**: TailwindCSS theme integration.

---

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/hangman.git
   cd hangman
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open the app in your browser

---

## Technologies Used
1. React: For building the user interface.
2. React Router: For navigation between screens.
3. TailwindCSS: For styling the app.
4. Vite: For fast development and build tooling.
5. React Toastify: For notifications.
---

## File Structure

The project is organized into the following directories and files:

```
src/
├── components/       # Reusable components (e.g., Button, TextInput)
├── Pages/            # Game screens (StartGame, PlayGame)
├── assets/           # Static assets (images, etc.)
├── [App.jsx](http://_vscodecontentref_/1)           # Main app component
├── [main.jsx](http://_vscodecontentref_/2)          # Entry point
├── [index.css](http://_vscodecontentref_/3)         # Global styles
```

## How to Play
1. Navigate to the Start Game screen.
2. Enter a word or phrase and click "OK".
3. Guess the word by selecting letters.
4. Each incorrect guess progresses the Hangman drawing.
5. Win by guessing all letters before the Hangman is fully drawn.
6. Lose if the Hangman is fully drawn before guessing the word.

## Screenshots Folder
All screenshots are located in the ScreenShot/ directory.

---

enjoy playing the game!
