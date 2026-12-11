/** Start of Tuesday 26 Jan 2027 in Helsinki (EET, UTC+2). Hidden from that morning, the day after the course has started. */
export const BASICS_COURSE_VISIBLE_UNTIL = new Date('2027-01-26T00:00:00+02:00');

export function isBasicsCourseVisible(now: Date = new Date()): boolean {
	return now < BASICS_COURSE_VISIBLE_UNTIL;
}
