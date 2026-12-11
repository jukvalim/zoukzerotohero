import { describe, expect, it } from 'vitest';
import { BASICS_COURSE_VISIBLE_UNTIL, isBasicsCourseVisible } from './basicsCourse';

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
