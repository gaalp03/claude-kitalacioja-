// The colours a finished house can get: walls and a roof that goes with them. The walls and roofs of the
// valley share their materials (materials.js), so a painted house wears two copies of its own.
import { mats, paintedCopy } from '../world/materials.js';
import { tk } from '../core/i18n.js';

export const HOUSE_COLORS = [
  { id: 'cream', title: tk('Cream'), wall: 0xf6e2a8, roof: 0x6a4632 },
  { id: 'sage', title: tk('Sage'), wall: 0x9cb285, roof: 0x4a4438 },
  { id: 'sky', title: tk('Sky blue'), wall: 0x8fc0de, roof: 0x34465e },
  { id: 'terracotta', title: tk('Terracotta'), wall: 0xc27551, roof: 0x43393a },
  { id: 'slate', title: tk('Slate'), wall: 0x7b838b, roof: 0xa04a34 },
];
export const ORIGINAL = tk('Original colours');
export const COLOR_PRICE = 1000; // times the valley's multiplier; the original is free

export const houseColor = (id) => HOUSE_COLORS.find((c) => c.id === id) || null;

// What a house of this design was built with, as [wall, roof] materials.
export const stockPaint = ({ wallMat, roofMat }) => [mats()[wallMat], mats()[roofMat]];

// Put the colour `id` (null: the original) on the merged house. The copies it wore before are released.
// -> the new copies { wall, roof }, or null
export function paintHouse(house, design, id, worn) {
  const M = mats(), color = houseColor(id), [wall, roof] = stockPaint(design);
  const paint = color && { wall: paintedCopy(wall, color.wall), roof: paintedCopy(roof, color.roof) };
  const roofs = [M.roofRed, M.roofGrey, M.roofFlat]; // (the ridge of a red roof is grey)
  house.traverse((o) => {
    if (!o.isMesh) return;
    const stock = o.userData.stock || o.material, part = stock === wall ? 'wall' : roofs.includes(stock) ? 'roof' : null;
    if (!part) return;
    o.userData.stock = stock;
    o.material = paint ? paint[part] : stock;
  });
  worn?.wall.dispose();
  worn?.roof.dispose();
  return paint;
}
