import { localizeHref } from '$lib/paraglide/runtime';
import { normalizePathname } from '$lib/site';

/** Start of Tuesday 26 Jan 2027 in Helsinki (EET, UTC+2). Hidden from that morning, the day after the course has started. */
export const BASICS_COURSE_VISIBLE_UNTIL = new Date('2027-01-26T00:00:00+02:00');

/**
 * Early-bird pricing ends at the end of 31 Dec 2026 Helsinki time (Europe/Helsinki, EET).
 * Change this single constant for the next season — client-side checks use it at runtime
 * so no rebuild is required for the deadline to take effect.
 */
export const EARLY_BIRD_ENDS_AT = new Date('2027-01-01T00:00:00+02:00');

export const BASICS_REGISTRATION_HASH = 'ready-to-join';
/** Delocalized registration path + hash; use {@link getBasicsRegistrationHref} for locale-aware links. */
export const BASICS_REGISTRATION_PATH = `/basics#${BASICS_REGISTRATION_HASH}`;

/** Locale-aware link to the basics registration section (e.g. `/basics#ready-to-join` or `/en/basics#ready-to-join`). */
export function getBasicsRegistrationHref(): string {
	return normalizePathname(localizeHref(BASICS_REGISTRATION_PATH));
}

export function isBasicsCourseVisible(now: Date = new Date()): boolean {
	return now < BASICS_COURSE_VISIBLE_UNTIL;
}

export function isEarlyBirdActive(now: Date = new Date()): boolean {
	return now < EARLY_BIRD_ENDS_AT;
}
