## 🔹 Step 1: Node.js Install করা

- টার্মিনালে চেক করো:
    
    ```bash
    node -v
    npm -v
    
    ```
    

---

## 🔹 Step 2: নতুন প্রোজেক্ট সেটআপ

টার্মিনালে লেখো:

```bash
mkdir token-counter
cd token-counter
npm init -y

```

---

## 🔹 Step 3: `gpt-tokenizer` ইনস্টল করা

এটা OpenAI এর টোকেনাইজারের মতো কাজ করে।

npm install gpt-tokenizer

👉 যদি তোমার `package.json` এ `"type": "module"` না থাকে, তাহলে ফাইলে **CommonJS সিনট্যাক্স** ব্যবহার করতে হবে:

```jsx
const { encode } = require("gpt-tokenizer");

```

run code::: node tokenCount.js