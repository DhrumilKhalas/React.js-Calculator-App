# Calculator App (React)

A clean, responsive **calculator built with React** and hooks. It supports addition, subtraction, multiplication, division and decimals, shows a **live preview of the result** while you type, and lets you delete the last character.

## Features

- **Live result preview:** the running result appears in brackets above the expression after every digit
- **Input rules:** an operator can't start an expression or follow another operator, so inputs like `+5` or `5++` are blocked
- **DEL button** to remove the last character, and **=** to replace the expression with its result so you can keep calculating
- **Responsive card layout** that is centered on the page with a maximum width of 400 px

## How it works

- Two pieces of state, `calc` (the expression) and `result` (the preview), are managed with the `useState` hook.
- `updateCalc()` checks the operator rules, appends the pressed key and updates the preview.
- `createDigits()` generates the 1 to 9 buttons in a loop instead of writing each one by hand.

## Tech stack

React 18, JavaScript, CSS, Create React App

## How to run

```bash
npm install
npm start
```

Then open `http://localhost:3000`. To create an optimized production build in the `build` folder, run `npm run build`.

## Project structure

```
src/App.js      Calculator component: state, input rules, display and buttons
src/App.css     Layout and button styling
src/index.js    App entry point
public/         HTML template and logo
```
