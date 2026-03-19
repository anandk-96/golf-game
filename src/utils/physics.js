// Physics utility for golf ball movement

import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Ball physics constants
export const PHYSICS = {
  // Movement
  maxPower: 25,
  minPower: 2,
  friction: 0.98,
  minVelocity: 0.1,
  
  // Ball properties
  ballRadius: 12,
  
  // Course boundaries
  courseTop: 100,
  courseBottom: SCREEN_HEIGHT - 180,
  courseLeft: 20,
  courseRight: SCREEN_WIDTH - 20,
  
  // Collision
  bounceDamping: 0.6,
  wallBounceDamping: 0.7,
  sandFriction: 0.85,
};

// Check if point is inside a rectangle
export const isPointInRect = (px, py, rect) => {
  return (
    px >= rect.x &&
    px <= rect.x + rect.width &&
    py >= rect.y &&
    py <= rect.y + rect.height
  );
};

// Check if point is inside a circle
export const isPointInCircle = (px, py, cx, cy, radius) => {
  const dx = px - cx;
  const dy = py - cy;
  return (dx * dx + dy * dy) <= (radius * radius);
};

// Check collision between ball and rectangle
export const checkBallRectCollision = (ballX, ballY, ballRadius, rect) => {
  // Find closest point on rectangle to ball center
  const closestX = Math.max(rect.x, Math.min(ballX, rect.x + rect.width));
  const closestY = Math.max(rect.y, Math.min(ballY, rect.y + rect.height));
  
  const dx = ballX - closestX;
  const dy = ballY - closestY;
  const distanceSquared = dx * dx + dy * dy;
  
  if (distanceSquared <= ballRadius * ballRadius) {
    return {
      collision: true,
      closestX,
      closestY,
      distance: Math.sqrt(distanceSquared),
    };
  }
  
  return { collision: false };
};

// Check collision between ball and circle
export const checkBallCircleCollision = (ballX, ballY, ballRadius, cx, cy, radius) => {
  const dx = ballX - cx;
  const dy = ballY - cy;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  if (distance <= ballRadius + radius) {
    return {
      collision: true,
      distance,
      dx,
      dy,
    };
  }
  
  return { collision: false };
};

// Calculate collision response for rectangle
export const resolveRectCollision = (ballX, ballY, ballVx, ballVy, collision) => {
  const { closestX, closestY } = collision;
  
  // Calculate normal vector
  let nx = ballX - closestX;
  let ny = ballY - closestY;
  const length = Math.sqrt(nx * nx + ny * ny) || 1;
  nx /= length;
  ny /= length;
  
  // Move ball outside collision
  const overlap = PHYSICS.ballRadius - collision.distance;
  const newX = ballX + nx * overlap;
  const newY = ballY + ny * overlap;
  
  // Reflect velocity
  const dotProduct = ballVx * nx + ballVy * ny;
  const newVx = ballVx - 2 * dotProduct * nx * PHYSICS.wallBounceDamping;
  const newVy = ballVy - 2 * dotProduct * ny * PHYSICS.wallBounceDamping;
  
  return {
    x: newX,
    y: newY,
    vx: newVx,
    vy: newVy,
  };
};

// Check if ball is in hole
export const checkHoleCollision = (ballX, ballY, holeX, holeY, holeRadius = 20) => {
  const dx = ballX - holeX;
  const dy = ballY - holeY;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  // Ball must be slow enough to fall in
  return {
    inHole: distance <= holeRadius,
    distance,
  };
};

// Apply friction to velocity
export const applyFriction = (vx, vy, friction = PHYSICS.friction) => {
  return {
    vx: vx * friction,
    vy: vy * friction,
  };
};

// Check if ball is moving
export const isMoving = (vx, vy) => {
  return Math.abs(vx) > PHYSICS.minVelocity || Math.abs(vy) > PHYSICS.minVelocity;
};

// Calculate power from drag distance
export const calculatePower = (startX, startY, endX, endY, maxPower = PHYSICS.maxPower) => {
  const dx = startX - endX;
  const dy = startY - endY;
  const distance = Math.sqrt(dx * dx + dy * dy);
  const power = Math.min(distance * 0.15, maxPower);
  return { power, dx, dy, distance };
};

// Normalize vector
export const normalize = (x, y) => {
  const length = Math.sqrt(x * x + y * y) || 1;
  return { x: x / length, y: y / length };
};

// Screen dimensions
export const SCREEN = {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
};

export default PHYSICS;
