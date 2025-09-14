import jsdom from "global-jsdom";

jsdom(undefined, {
  url: "https://test.example.com", // ⚠️ Failing to specify this will likely lead to many 🤬
});
