import { describe, expect, it } from "vitest";
import { teleinformatica } from "@/areas/teleinformatica";

// Models and assistants change constantly: the area describes concepts only.
const NAMES =
  /\b(GPT-?\d[\w.]*|BloombergGPT|ChatGPT|Claude|Gemini|Llama|Mistral|Qwen|Phi-?\d|Gemma|DeepSeek|StarCoder|Med-PaLM|Harvey|Copilot|Cursor|Windsurf|Codeium|Devin|Codex|Charlotte AI|Sora|Veo)\b/;

describe("teleinformatica names concepts, not AI models", () => {
  it("radar lines", () => {
    expect(JSON.stringify(teleinformatica.content!.radar.technologies)).not.toMatch(NAMES);
  });
  it("trajectory map", () => {
    const { build } = teleinformatica.content!.trajectory;
    expect(JSON.stringify(build())).not.toMatch(NAMES);
  });
});
