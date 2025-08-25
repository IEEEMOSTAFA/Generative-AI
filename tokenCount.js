// import { encode } from "gpt-tokenizer";
const { encode } = require("gpt-tokenizer");
// node tokenCount.js



const textEn = "Hello, how are you?";
const textBn = "আমি বাংলাদেশে থাকি।";

// English টেক্সট
const tokensEn = encode(textEn);
console.log("English Text:", textEn);
console.log("Tokens:", tokensEn);
console.log("Token Count:", tokensEn.length);

// Bangla টেক্সট
const tokensBn = encode(textBn);
console.log("\nBangla Text:", textBn);
console.log("Tokens:", tokensBn);
console.log("Token Count:", tokensBn.length);

