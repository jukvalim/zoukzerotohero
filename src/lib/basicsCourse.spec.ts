import { describe, expect, it } from 'vitest';
import {
	BASICS_COURSE_VISIBLE_UNTIL,
	EARLY_BIRD_ENDS_AT,
	isBasicsCourseVisible,
	isEarlyBirdActive
} from './basicsCourse';

describe('isBasicsCourseVisible', () => {
	it('is visible on Monday 25 January 2027 in Helsinki', () => {
		expect(isBasicsCourseVisible(new Date('2027-01-25T23:59:59+02:00'))).toBe(true);
	});

	it('is hidden from Tuesday 26 January 2027 in Helsinki', () => {
		expect(isBasicsCourseVisible(new Date('2027-01-26T00:00:00+02:00'))).toBe(false);
	});

	it('uses the Helsinki midnight cutoff', () => {
		expect(BASICS_COURSE_VISIBLE_UNTIL.toISOString()).toBe('2027-01-25T22:00:00.000Z');
	});
});

describe('isEarlyBirdActive', () => {
	it('is active on 31 Dec 2026 at 23:59 Helsinki time', () => {
		expect(isEarlyBirdActive(new Date('2026-12-31T23:59:59+02:00'))).toBe(true);
	});

	it('is inactive from 1 Jan 2027 at 00:00 Helsinki time', () => {
		expect(isEarlyBirdActive(new Date('2027-01-01T00:00:00+02:00'))).toBe(false);
	});

	it('keeps the early-bird cutoff in one place (end of 31 Dec 2026 Helsinki)', () => {
		expect(EARLY_BIRD_ENDS_AT.toISOString()).toBe('2026-12-31T22:00:00.000Z');
	});
});
