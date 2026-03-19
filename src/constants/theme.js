// Golf Game Theme Colors and Constants

export const COLORS = {
  // Primary Golf Theme
  golfGreen: '#1a5f2e',
  golfGreenLight: '#2d8a45',
  golfGreenDark: '#0d3a1c',
  
  // Fairway colors
  fairway: '#4a9c5d',
  fairwayLight: '#6ab87a',
  
  // Ball colors
  ballWhite: '#ffffff',
  ballShadow: '#cccccc',
  
  // UI Colors
  gold: '#d4af37',
  goldLight: '#e8c44a',
  goldDark: '#b8962b',
  
  // Hazard colors
  sand: '#f4d03f',
  sandLight: '#f7dc6f',
  water: '#3498db',
  waterLight: '#5dade2',
  waterDark: '#2980b9',
  
  // Wall/Obstacle colors
  wall: '#5d6d7e',
  wallLight: '#7d8b9c',
  
  // Hole colors
  hole: '#1a1a1a',
  holeRing: '#333333',
  
  // UI Elements
  white: '#ffffff',
  black: '#000000',
  gray: '#7f8c8d',
  grayLight: '#bdc3c7',
  grayDark: '#2c3e50',
  
  // Text colors
  textPrimary: '#ffffff',
  textSecondary: '#e0e0e0',
  textDark: '#2c3e50',
  
  // Button colors
  buttonPrimary: '#d4af37',
  buttonPrimaryPressed: '#b8962b',
  buttonSecondary: '#2d8a45',
  buttonSecondaryPressed: '#1a5f2e',
  
  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
};

export const FONTS = {
  size: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
    xxxl: 48,
    title: 56,
  },
  weight: {
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const LEVELS = [
  {
    id: 1,
    name: 'Practice Green',
    difficulty: 'Easy',
    description: 'A simple straight shot to the hole',
    par: 2,
  },
  {
    id: 2,
    name: 'Sand Trap Challenge',
    difficulty: 'Easy',
    description: 'Navigate around the sand trap',
    par: 3,
  },
  {
    id: 3,
    name: 'Water Hazard',
    difficulty: 'Medium',
    description: 'Avoid the water or take the penalty',
    par: 4,
  },
  {
    id: 4,
    name: 'The Maze',
    difficulty: 'Hard',
    description: 'Multiple walls block your path',
    par: 5,
  },
  {
    id: 5,
    name: 'Ultimate Challenge',
    difficulty: 'Expert',
    description: 'All hazards combined',
    par: 6,
  },
];

export const SCREEN_NAMES = {
  START: 'Start',
  LEVEL_SELECTION: 'LevelSelection',
  GAME: 'Game',
};

// Level 1 Course Data - Practice Green (NO OBSTACLES)
// Course is very long - hole NOT visible from starting point
// Player must hit ball multiple times to reach hole (max 5 strokes)
export const LEVEL_COURSES = {
  1: {
    id: 1,
    name: 'Practice Green',
    par: 3,
    maxStrokes: 5,
    
    // Course is very long - starts at bottom, hole at top
    // Total course height: ~1400px (hole at 100, tee at 1300)
    courseHeight: 1400,
    
    // Ball starting position (bottom center of course)
    ballStart: { x: 180, y: 1300 },
    
    // Hole position (top center of course) - NOT visible from start
    hole: { x: 180, y: 100, radius: 20 },
    
    // Course boundaries
    boundaries: {
      top: 80,
      bottom: 1350,
      left: 20,
      right: 340,
    },
    
    // NO obstacles in Level 1
    obstacles: [],
    
    // No water hazards in Level 1
    waterHazards: [],
    
    // No walls in Level 1
    walls: [],
  },
};

export default { COLORS, FONTS, SPACING, LEVELS, SCREEN_NAMES, LEVEL_COURSES };
