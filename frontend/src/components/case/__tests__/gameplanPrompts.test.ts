import { buildGameplanPrompt, buildRefinePrompt } from '../gameplanPrompts';

describe('gameplan prompts', () => {
  it('initial prompt carries the situation and demands the JSON shape', () => {
    const prompt = buildGameplanPrompt('My ex keeps missing exchanges.');

    expect(prompt).toContain('My ex keeps missing exchanges.');
    expect(prompt).toMatch(/ONLY a JSON object/i);
    expect(prompt).toContain('"legalStrategy"');
    expect(prompt).toContain('"nextSteps"');
    expect(prompt).toContain('FL-300');
  });

  it('existing-gameplan prompt includes the prior plan and the JSON shape', () => {
    const prompt = buildGameplanPrompt('Situation here.', 'Old plan text');

    expect(prompt).toContain('Old plan text');
    expect(prompt).toMatch(/ONLY a JSON object/i);
  });

  it('refine prompt carries the customization and the JSON shape', () => {
    const prompt = buildRefinePrompt('Add school pickup details');

    expect(prompt).toContain('Add school pickup details');
    expect(prompt).toMatch(/ONLY a JSON object/i);
  });
});
