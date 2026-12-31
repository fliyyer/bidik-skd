// Options are authored in rank order and distributed across A–E at assembly.
export function assemble(rows: string[][], start: number, weighted = false) {
  return rows.map(([text, explanation, ...choices], index) => {
    const ref = start + index;
    const order = Array.from(
      { length: 5 },
      (_, i) => (i + ref * 3 + Math.floor(ref / 5)) % 5,
    );
    return {
      ref,
      text,
      explanation,
      key: order.indexOf(0),
      options: order.map((rank) => [choices[rank]]),
      ...(weighted && { weights: order.map((rank) => 5 - rank) }),
    };
  });
}
