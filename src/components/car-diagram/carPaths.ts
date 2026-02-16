// Top-down view of a sedan, viewBox 0 0 300 520
// Car faces upward (front at top)
// Designed for clear visual separation and large touch targets

export const CAR_SVG_PATHS: Record<string, string> = {
  // Front
  front_bumper:
    "M 80,25 Q 90,8 150,8 Q 210,8 220,25 L 225,55 Q 150,48 75,55 Z",
  hood:
    "M 75,55 Q 150,48 225,55 L 220,155 Q 150,148 80,155 Z",
  windshield:
    "M 80,155 Q 150,148 220,155 L 213,200 Q 150,193 87,200 Z",

  // Top
  roof:
    "M 87,200 Q 150,193 213,200 L 213,340 Q 150,333 87,340 Z",

  // Rear
  rear_window:
    "M 87,340 Q 150,333 213,340 L 220,385 Q 150,378 80,385 Z",
  trunk:
    "M 80,385 Q 150,378 220,385 L 225,465 Q 150,458 75,465 Z",
  rear_bumper:
    "M 75,465 Q 150,458 225,465 L 220,500 Q 150,507 80,500 Z",

  // Left side (viewer's left = car's right in top-down)
  front_right_fender:
    "M 80,55 L 75,55 L 58,62 L 55,155 L 80,155 Z",
  right_front_door:
    "M 55,160 L 80,160 L 87,200 L 87,275 L 55,275 Z",
  right_rear_door:
    "M 55,280 L 87,280 L 87,340 L 80,385 L 55,385 Z",
  rear_right_fender:
    "M 55,390 L 80,390 L 75,465 L 58,465 L 55,390 Z",

  // Right side (viewer's right = car's left in top-down)
  front_left_fender:
    "M 220,55 L 225,55 L 242,62 L 245,155 L 220,155 Z",
  left_front_door:
    "M 245,160 L 220,160 L 213,200 L 213,275 L 245,275 Z",
  left_rear_door:
    "M 245,280 L 213,280 L 213,340 L 220,385 L 245,385 Z",
  rear_left_fender:
    "M 245,390 L 220,390 L 225,465 L 242,465 L 245,390 Z",

  // Mirrors
  right_mirror:
    "M 55,168 L 40,165 L 38,182 L 55,185 Z",
  left_mirror:
    "M 245,168 L 260,165 L 262,182 L 245,185 Z",
};

// Label positions for each area (x, y coordinates for text placement)
export const CAR_LABEL_POSITIONS: Record<string, { x: number; y: number; fontSize?: number }> = {
  front_bumper: { x: 150, y: 38 },
  hood: { x: 150, y: 108 },
  windshield: { x: 150, y: 180 },
  roof: { x: 150, y: 270 },
  rear_window: { x: 150, y: 365 },
  trunk: { x: 150, y: 428 },
  rear_bumper: { x: 150, y: 486 },
  front_right_fender: { x: 67, y: 108, fontSize: 6 },
  right_front_door: { x: 67, y: 220, fontSize: 6 },
  right_rear_door: { x: 67, y: 335, fontSize: 6 },
  rear_right_fender: { x: 67, y: 428, fontSize: 6 },
  front_left_fender: { x: 233, y: 108, fontSize: 6 },
  left_front_door: { x: 233, y: 220, fontSize: 6 },
  left_rear_door: { x: 233, y: 335, fontSize: 6 },
  rear_left_fender: { x: 233, y: 428, fontSize: 6 },
  right_mirror: { x: 46, y: 178, fontSize: 5 },
  left_mirror: { x: 254, y: 178, fontSize: 5 },
};
