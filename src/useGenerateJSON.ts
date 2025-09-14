import { generateJSON } from "@tiptap/html";

export type UseGenerateJSONInput = {
  html: string;
};

export function useGenerateJSON({ html }: UseGenerateJSONInput) {
  // generateJSON expects a browser-like environment; we call it directly
  const json = generateJSON(html, []);
  return json;
}
