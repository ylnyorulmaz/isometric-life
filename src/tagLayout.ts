// Üst üste binen isim etiketlerini ekran uzayında dikey olarak ayırır.
// Seçili ve fareyle üzerine gelinen etiket yerinde kalır; diğerleri yukarı kayar.
export type TagBox = {
  id: string;
  x: number;
  top: number;
  width: number;
  height: number;
  priority?: number;
};

export type TagPlacement = { id: string; top: number; lift: number };

export function stackTags(
  boxes: TagBox[],
  gap = 4,
  minTop = 4,
): TagPlacement[] {
  const ordered = boxes
    .map((box, index) => ({ box, index }))
    .sort(
      (a, b) =>
        (b.box.priority ?? 0) - (a.box.priority ?? 0) ||
        b.box.top - a.box.top ||
        a.box.x - b.box.x ||
        a.box.id.localeCompare(b.box.id),
    );
  const placed: { x: number; top: number; width: number; height: number }[] = [];
  const result = new Map<string, TagPlacement>();
  for (const { box } of ordered) {
    let top = box.top;
    for (let guard = 0; guard <= ordered.length; guard++) {
      let moved = false;
      for (const other of placed) {
        const overlapX =
          Math.abs(box.x - other.x) < (box.width + other.width) / 2 + 2;
        if (!overlapX) continue;
        const overlapY =
          top < other.top + other.height + gap &&
          top + box.height > other.top - gap;
        if (!overlapY) continue;
        top = other.top - box.height - gap;
        moved = true;
      }
      if (!moved) break;
    }
    if (top < minTop) top = minTop;
    placed.push({ x: box.x, top, width: box.width, height: box.height });
    result.set(box.id, {
      id: box.id,
      top,
      lift: Math.max(0, box.top - top),
    });
  }
  return boxes.map((box) => result.get(box.id)!);
}
