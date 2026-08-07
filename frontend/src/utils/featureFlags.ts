/** Returns true only when REACT_APP_GMAIL_ENABLED is exactly "true". Default off. */
export function gmailEnabled(): boolean {
  return process.env.REACT_APP_GMAIL_ENABLED === 'true';
}

/**
 * AI gameplan (story -> personalized plan) is gated off pending attorney review
 * of UPL question Q6 (legal/attorney-review-packet). Default off.
 */
export function gameplanEnabled(): boolean {
  return process.env.REACT_APP_GAMEPLAN_ENABLED === 'true';
}
