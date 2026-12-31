export type Result = { attemptId: string; scores: number[]; total: number };
export type Player = Result & { id: string };
export function result(attemptId: string, scores: number[]): Result {
  return { attemptId, scores, total: scores.reduce((sum, n) => sum + n, 0) };
}

export function ranked(players: Player[]) {
  const sorted = [...players].sort(
    (a, b) => b.total - a.total || a.id.localeCompare(b.id),
  );
  let rank = 0;
  return sorted.map((player, index) => {
    if (index === 0 || sorted[index - 1].total !== player.total)
      rank = index + 1;
    return { ...player, rank };
  });
}

export async function playerId(pack: number, uid: string) {
  const bytes = new TextEncoder().encode(pack + ":" + uid);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (n) =>
    n.toString(16).padStart(2, "0"),
  )
    .join("")
    .toUpperCase();
}
