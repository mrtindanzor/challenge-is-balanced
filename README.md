# Balanced Text

A simple JavaScript function that checks whether parentheses, brackets, and braces in a string are balanced.

## Usage

```js
const { isBalanced } = require("./index.js");

isBalanced("()");   // true
isBalanced("([)]"); // false
isBalanced("{[()]}"); // true
```

## Functions

### `isBalanced(text)`

Returns `true` if all `()`, `[]`, and `{}` pairs are properly nested and closed, `false` otherwise. Non-bracket characters are ignored.

## Versions

- **`index.js`** — Filters on-the-fly while iterating each character.
- **`version2.js`** — Pre-filters non-bracket characters with a regex before iterating.

## Run

```sh
npm start        # runs index.js
npm run dev      # runs version2.js with --watch
```
