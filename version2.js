const closingSet = new Set([")", "]", "}"]);
const balancedPairs = new Set(["()", "[]", "{}"]);
const extractCharacterReg = /[^(|)|{|}|[\]]/g;

/**
 * @param {string} text
 * @returns {boolean} */
function isBalanced(text) {
	if (typeof text !== "string") return false;

	const characters = text.replaceAll(extractCharacterReg, "");

	if (characters === "") return true;

	/** @type {string[]} */
	const seenCharacters = [];

	for (let i = 0; i < characters.length; i++) {
		const character = characters[i];
		if (i === 0 && closingSet.has(character)) return false;

		if (i === 0) {
			seenCharacters.push(character);
			continue;
		}

		const lastSeen = seenCharacters[seenCharacters.length - 1] ?? "";

		if (balancedPairs.has(`${lastSeen}${character}`)) {
			seenCharacters.pop();
			continue;
		}

		if (closingSet.has(character)) return false;
		seenCharacters.push(character);
	}

	return seenCharacters.length === 0;
}

isBalanced("()"); /** @returns {true} */
isBalanced("([])"); /** @returns {true} */
isBalanced("{[()]}"); /** @returns {true} */
isBalanced("([)]"); /** @returns {false} */
isBalanced("((("); /** @returns {false} */
isBalanced("hello(world)"); /** @returns {true} */
isBalanced("([{}])"); /** @returns {true} */
isBalanced("[(])"); /** @returns {false} */
isBalanced("function(){ return [1,2,3]; }"); /** @returns {true} */
isBalanced("{{{{"); /** @returns {false} */
isBalanced(""); /** @returns {true} */
isBalanced("[({})](%28%29)"); /** @returns {true} */
isBalanced("(()[]{}"); /** @returns {false} */
isBalanced("coding"); /** @returns {true} */
isBalanced("{[(hello)]}"); /** @returns {true} */
