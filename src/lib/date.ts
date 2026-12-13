// Dates are formatted at build time. Pinning the time zone keeps the output
// the same on every machine — a local build (UTC+7) would otherwise show a
// project pushed at 19:11 UTC on the next day. CI builds in UTC already.
const formatter = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC' });

/** 27/04/2026 */
export const formatDate = (date: Date | string) => formatter.format(new Date(date));
