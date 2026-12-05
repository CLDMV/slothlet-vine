/**
 *
 *	@Project: @cldmv/slothlet-vine
 *	@Filename: tests/fixtures/serve-api/math.mjs
 *	@Date: 2026-08-27T08:03:34-07:00 (1787843014)
 *	@Author: Nate Corcoran <CLDMV>
 *	@Email: <Shinrai@users.noreply.github.com>
 *	-----
 *	@Last modified by: Nate Corcoran <CLDMV> (Shinrai@users.noreply.github.com)
 *	@Last modified time: 2026-12-04T20:34:11-08:00 (1796445251)
 *	-----
 *	@Copyright: Copyright (c) 2013-2026 Catalyzed Motivation Inc. All rights reserved.
 *
 */

/**
 * @param {number} a - Left operand.
 * @param {number} b - Right operand.
 * @returns {number} The sum.
 */
export function add(a, b) {
	return a + b;
}

/** A non-callable export — never part of a served surface. @type {number} */
export const answer = 42;
