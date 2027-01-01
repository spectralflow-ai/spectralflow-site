/**
 * Open roles. The offers themselves live under app/(en)/careers and
 * app/fr/careers; the pages that only mention them read the closing date here,
 * and stop mentioning them once it has passed (these pages are revalidated).
 */

/** End of the last day to apply, Paris time. */
const CLOSES_AT = Date.parse("2027-01-24T23:59:59+01:00");

export function rolesOpen(): boolean {
  return Date.now() <= CLOSES_AT;
}
