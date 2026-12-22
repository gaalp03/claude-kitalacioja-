// Share of the contract that comes on top at the handover, by stars.
const STAR_BONUS = [0, 0, 0.1, 0.25];

// The bonus for a rating on a contract of `pay` (already scaled by the valley).
export function starBonus(pay, stars) {
  return Math.round(pay * STAR_BONUS[stars]);
}

// Later deliveries haven't spawned yet, but count toward the handover rating.
export function placementScore(plot) {
  let total = 0, placed = 0, perfect = 0;
  for (const phase of plot.phases) total += phase.elements.length;
  for (const el of plot.elements) {
    if (el.state !== 'placed') continue;
    placed++;
    if (el.perfect) perfect++;
  }
  const two = Math.ceil(total / 2);
  const three = Math.ceil(total * 85 / 100);
  const stars = !total ? 1 : perfect >= three ? 3 : perfect >= two ? 2 : 1;
  const target = stars === 1 ? two : three;
  const next = total && stars < 3 && perfect + total - placed >= target ? target : null;
  return { total, perfect, stars, next };
}
