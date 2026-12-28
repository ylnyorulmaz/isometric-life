# Art direction

SUDE is a warm, sunlit miniature home. Keep each object recognizable at the default phone zoom, even when most of its detail disappears.

- Start with a clear silhouette. A reading chair needs a high back and arms. A stool needs a low, uninterrupted seat. Check both from behind.
- Use honey wood (#EEC597), sage (#99BDAA) and cream (#FFEFD2) for large surfaces. Use terracotta or turquoise for accents. Reserve bright green for a valid target and red for blocked placement.
- Use broad matte surfaces and a few large details. Let scene lighting supply shadows. Check both noon and night.
- One unit equals one tile. Use Y up, +Z forward, feet on the floor. Keep legs, handles and the body inside the declared footprint. Leave space for the actor at the interaction edge.
- Keep interface labels short and in Turkish. Pair color with text or a symbol. Test portrait and landscape with the construction palette open.

Review all four camera angles, full and cut walls, placement, rotation and one interaction. Include a screenshot and the provenance described in [ASSETS.md](ASSETS.md).

## Residents

Keep the jaw, neckline, shoulders, waist and shoe soles legible in silhouette. The torso and limbs use elliptical cross sections in `src/anatomy.ts`. Dimensions are local to the joints, with +Z pointing forward. Preserve the same world-space foot anchor across sizes. Adjust seated hip height and held props when changing proportions.

Check short hair, bun and long hair from front, side and back. Check a seated resident on a rotated sofa, the phone at the ear and both sides of a hug. Batch fixed details per joint and release the generated buffers when replacing a preview.
