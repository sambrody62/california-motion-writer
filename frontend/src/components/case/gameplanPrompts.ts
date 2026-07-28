/**
 * Prompts for the gameplan chat session. The JSON shape mirrors GameplanData
 * (utils/gameplanParser.ts) so responses parse directly; the parser keeps a
 * section-extraction fallback for models that answer in prose anyway.
 */
const JSON_SHAPE_INSTRUCTION = `Respond with ONLY a JSON object — no prose before or after — in exactly this shape:
{"analysis": "<2-4 sentences>", "legalStrategy": "<2-4 sentences>", "recommendedForms": ["FL-300"], "timeline": "<1-2 sentences>", "keyConsiderations": ["<item>"], "nextSteps": ["<item>"]}
recommendedForms may only contain codes from: FL-300, FL-320, D-046, FL-305, FL-150, FL-335, FL-410, FL-411, MC-030.`;

export const buildGameplanPrompt = (
  caseDescription: string,
  existingGameplan?: string | null
): string =>
  existingGameplan
    ? `I have a California family law case. Here's my situation: ${caseDescription}

I already have this gameplan: ${existingGameplan}

Review my existing gameplan and update the analysis, legal strategy, court forms, timeline, key considerations, and next steps as needed.

${JSON_SHAPE_INSTRUCTION}`
    : `I have a California family law case. Here's my situation: ${caseDescription}

Create a comprehensive legal gameplan: analysis of my situation and rights, recommended legal strategy, which California court forms I need to file, a recommended filing timeline, key considerations and potential challenges, and step-by-step next actions.

${JSON_SHAPE_INSTRUCTION}`;

export const buildRefinePrompt = (customization: string): string =>
  `Based on our previous discussion, refine the gameplan with this additional input: ${customization}

${JSON_SHAPE_INSTRUCTION}`;
