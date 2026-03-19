import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  Modal,
  PanResponder,
} from 'react-native';
import { COLORS, FONTS, SPACING, LEVEL_COURSES } from '../constants/theme';
import { GolfBall, Hole, Joystick } from '../components';
import {
  PHYSICS,
  checkBallRectCollision,
  resolveRectCollision,
  checkHoleCollision,
  applyFriction,
  isMoving,
} from '../utils/physics';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const BALL_RADIUS = 12;

// Game states
const GAME_STATES = {
  AIMING: 'aiming',
  BALL_MOVING: 'ballMoving',
  BALL_IN_HOLE: 'ballInHole',
  OUT_OF_STROKES: 'outOfStrokes',
};

const GameScreen = ({ navigation, route }) => {
  const levelData = route?.params?.level || {
    id: 1,
    name: 'Practice Green',
    difficulty: 'Easy',
    description: 'A simple straight shot to the hole',
    par: 2,
  };
  
  const courseData = LEVEL_COURSES[levelData.id] || LEVEL_COURSES[1];
  
  // Game state
  const [gameState, setGameState] = useState(GAME_STATES.AIMING);
  const [strokes, setStrokes] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [resultMessage, setResultMessage] = useState('');
  const [isWin, setIsWin] = useState(false);
  
  // Ball state
  const [ballPos, setBallPos] = useState(courseData.ballStart);
  const [ballVel, setBallVel] = useState({ x: 0, y: 0 });
  const ballPosRef = useRef(courseData.ballStart);
  const ballVelRef = useRef({ x: 0, y: 0 });
  
  // Aiming state (for joystick)
  const [aimDirection, setAimDirection] = useState({ x: 0, y: -1 });
  const [aimPower, setAimPower] = useState(0);
  const [isAiming, setIsAiming] = useState(false);
  
  // Drag state (for drag and release)
  const [dragStart, setDragStart] = useState(null);
  const [dragCurrent, setDragCurrent] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  
  // Animation frame ref
  const animationRef = useRef(null);
  const lastTimeRef = useRef(Date.now());

  // Initialize game
  useEffect(() => {
    ballPosRef.current = courseData.ballStart;
    ballVelRef.current = { x: 0, y: 0 };
    setBallPos(courseData.ballStart);
    setBallVel({ x: 0, y: 0 });
    setStrokes(0);
    setGameState(GAME_STATES.AIMING);
    setIsAiming(false);
    setIsDragging(false);
    setAimPower(0);
  }, [levelData.id]);

  // Physics update loop
  useEffect(() => {
    if (gameState !== GAME_STATES.BALL_MOVING) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      return;
    }

    const updatePhysics = () => {
      lastTimeRef.current = Date.now();

      let { x: newX, y: newY } = ballPosRef.current;
      let { x: vx, y: vy } = ballVelRef.current;

      // Apply friction
      const frictionResult = applyFriction(vx, vy, PHYSICS.friction);
      vx = frictionResult.vx;
      vy = frictionResult.vy;

      // Update position
      newX += vx;
      newY += vy;

      // Check course boundaries
      const boundaries = courseData.boundaries;
      if (newX - BALL_RADIUS < boundaries.left) {
        newX = boundaries.left + BALL_RADIUS;
        vx = -vx * PHYSICS.wallBounceDamping;
      }
      if (newX + BALL_RADIUS > boundaries.right) {
        newX = boundaries.right - BALL_RADIUS;
        vx = -vx * PHYSICS.wallBounceDamping;
      }
      if (newY - BALL_RADIUS < boundaries.top) {
        newY = boundaries.top + BALL_RADIUS;
        vy = -vy * PHYSICS.bounceDamping;
      }
      if (newY + BALL_RADIUS > boundaries.bottom) {
        newY = boundaries.bottom - BALL_RADIUS;
        vy = -vy * PHYSICS.bounceDamping;
      }

      // Check wall collisions
      if (courseData.walls && courseData.walls.length > 0) {
        for (const wall of courseData.walls) {
          const collision = checkBallRectCollision(
            newX, newY, BALL_RADIUS,
            { x: wall.x, y: wall.y, width: wall.width, height: wall.height }
          );
          if (collision.collision) {
            const resolved = resolveRectCollision(newX, newY, vx, vy, collision);
            newX = resolved.x;
            newY = resolved.y;
            vx = resolved.vx;
            vy = resolved.vy;
          }
        }
      }

      // Update refs
      ballPosRef.current = { x: newX, y: newY };
      ballVelRef.current = { x: vx, y: vy };

      // Update state
      setBallPos({ x: newX, y: newY });
      setBallVel({ x: vx, y: vy });

      // Check if ball is in hole
      const holeCheck = checkHoleCollision(
        newX, newY,
        courseData.hole.x,
        courseData.hole.y,
        courseData.hole.radius
      );

      if (holeCheck.inHole && !isMoving(vx, vy)) {
        setGameState(GAME_STATES.BALL_IN_HOLE);
        setIsWin(true);
        setResultMessage(`Hole in ${strokes} strokes!`);
        setShowResult(true);
        return;
      }

      // Check if ball stopped
      if (!isMoving(vx, vy)) {
        setGameState(GAME_STATES.AIMING);
        return;
      }

      animationRef.current = requestAnimationFrame(updatePhysics);
    };

    lastTimeRef.current = Date.now();
    animationRef.current = requestAnimationFrame(updatePhysics);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [gameState]);

  // Joystick handlers - shoot on release
  const handleJoystickMove = useCallback(({ direction, power, isAiming: aiming }) => {
    if (gameState !== GAME_STATES.AIMING) return;
    setAimDirection({ x: direction.x, y: direction.y });
    setAimPower(power);
    setIsAiming(aiming);
    setIsDragging(false);
    setDragStart(null);
    setDragCurrent(null);
  }, [gameState]);

  const handleJoystickRelease = useCallback(() => {
    if (gameState !== GAME_STATES.AIMING) return;
    if (aimPower < 0.1) {
      setIsAiming(false);
      return;
    }

    const power = aimPower * PHYSICS.maxPower;
    const newVx = -aimDirection.x * power;
    const newVy = -aimDirection.y * power;

    ballVelRef.current = { x: newVx, y: newVy };
    setBallVel({ x: newVx, y: newVy });

    setStrokes(prev => {
      const newStrokes = prev + 1;
      if (newStrokes >= courseData.maxStrokes) {
        setTimeout(() => {
          if (gameState !== GAME_STATES.BALL_IN_HOLE) {
            setGameState(GAME_STATES.OUT_OF_STROKES);
            setIsWin(false);
            setResultMessage('Out of strokes! Try again.');
            setShowResult(true);
          }
        }, 2000);
      }
      return newStrokes;
    });

    setGameState(GAME_STATES.BALL_MOVING);
    setIsAiming(false);
    setAimPower(0);
  }, [gameState, aimDirection, aimPower, courseData.maxStrokes]);

  // Drag and release controls
  const dragPanResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: (evt) => {
        if (gameState !== GAME_STATES.AIMING) return false;
        const touchX = evt.nativeEvent.pageX;
        const touchY = evt.nativeEvent.pageY - 100;
        const dx = touchX - ballPosRef.current.x;
        const dy = touchY - ballPosRef.current.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < 60;
      },
      onMoveShouldSetPanResponder: () => gameState === GAME_STATES.AIMING,

      onPanResponderGrant: (evt) => {
        if (gameState !== GAME_STATES.AIMING) return;
        const touchX = evt.nativeEvent.pageX;
        const touchY = evt.nativeEvent.pageY - 100;
        setDragStart({ x: touchX, y: touchY });
        setDragCurrent({ x: touchX, y: touchY });
        setIsDragging(true);
        setIsAiming(false);
      },

      onPanResponderMove: (evt) => {
        if (gameState !== GAME_STATES.AIMING) return;
        const touchX = evt.nativeEvent.pageX;
        const touchY = evt.nativeEvent.pageY - 100;
        setDragCurrent({ x: touchX, y: touchY });

        if (dragStart) {
          const dx = touchX - dragStart.x;
          const dy = touchY - dragStart.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance > 10) {
            setAimDirection({
              x: -dx / distance,
              y: -dy / distance,
            });
            const power = Math.min(distance * 0.015, 1);
            setAimPower(power);
          }
        }
      },

      onPanResponderRelease: () => {
        if (gameState !== GAME_STATES.AIMING) return;
        if (aimPower < 0.1) {
          setIsDragging(false);
          setDragStart(null);
          setDragCurrent(null);
          return;
        }

        const power = aimPower * PHYSICS.maxPower;
        const newVx = aimDirection.x * power;
        const newVy = aimDirection.y * power;

        ballVelRef.current = { x: newVx, y: newVy };
        setBallVel({ x: newVx, y: newVy });

        setStrokes(prev => {
          const newStrokes = prev + 1;
          if (newStrokes >= courseData.maxStrokes) {
            setTimeout(() => {
              if (gameState !== GAME_STATES.BALL_IN_HOLE) {
                setGameState(GAME_STATES.OUT_OF_STROKES);
                setIsWin(false);
                setResultMessage('Out of strokes! Try again.');
                setShowResult(true);
              }
            }, 2000);
          }
          return newStrokes;
        });

        setGameState(GAME_STATES.BALL_MOVING);
        setIsDragging(false);
        setDragStart(null);
        setDragCurrent(null);
        setAimPower(0);
      },

      onPanResponderTerminate: () => {
        setIsDragging(false);
        setDragStart(null);
        setDragCurrent(null);
      },
    })
  ).current;

  // Handle back press
  const handleBackPress = () => {
    navigation.goBack();
  };

  // Handle retry
  const handleRetry = () => {
    ballPosRef.current = courseData.ballStart;
    ballVelRef.current = { x: 0, y: 0 };
    setBallPos(courseData.ballStart);
    setBallVel({ x: 0, y: 0 });
    setStrokes(0);
    setGameState(GAME_STATES.AIMING);
    setShowResult(false);
    setResultMessage('');
    setIsWin(false);
    setIsAiming(false);
    setIsDragging(false);
    setAimPower(0);
  };

  // Handle next level
  const handleNextLevel = () => {
    navigation.goBack();
  };

  // Calculate ball screen position
  const ballScreenY = Math.min(Math.max(ballPos.y - 100, 60), SCREEN_HEIGHT - 200);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <View style={styles.levelInfo}>
          <Text style={styles.levelName}>{levelData.name}</Text>
          <Text style={styles.levelPar}>PAR {levelData.par}</Text>
        </View>
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreLabel}>STROKES</Text>
          <Text style={[
            styles.scoreValue,
            strokes > levelData.par && styles.scoreOverPar,
          ]}>
            {strokes}
          </Text>
        </View>
      </View>

      {/* Course Area */}
      <View style={styles.courseArea} {...dragPanResponder.panHandlers}>
        {/* Fairway background */}
        <View style={styles.fairway}>
          {/* Hole */}
          <Hole
            x={courseData.hole.x - 20}
            y={courseData.hole.y - 100}
            radius={courseData.hole.radius}
          />

          {/* Tee marker */}
          <View style={styles.teeMarker}>
            <Text style={styles.teeText}>TEE</Text>
          </View>
        </View>

        {/* Golf Ball */}
        <GolfBall
          x={ballPos.x - 20}
          y={ballScreenY - 100}
          isMoving={gameState === GAME_STATES.BALL_MOVING}
        />

        {/* Aiming arrow */}
        {(isAiming || isDragging) && aimPower > 0.1 && (
          <View
            style={[
              styles.aimArrow,
              {
                left: ballPos.x - 20,
                top: ballScreenY - 100,
                transform: [
                  { rotate: `${Math.atan2(-aimDirection.y, -aimDirection.x)}rad` },
                ],
                width: 20 + aimPower * 60,
              },
            ]}
          />
        )}

        {/* Drag line */}
        {isDragging && dragStart && dragCurrent && (
          <View
            style={[
              styles.dragLine,
              {
                left: dragStart.x - 20,
                top: dragStart.y - 100,
                width: Math.sqrt(
                  Math.pow(dragCurrent.x - dragStart.x, 2) +
                  Math.pow(dragCurrent.y - dragStart.y, 2)
                ),
                transform: [{
                  rotate: `${Math.atan2(
                    dragCurrent.y - dragStart.y,
                    dragCurrent.x - dragStart.x
                  )}rad`
                }],
              },
            ]}
          />
        )}

        {/* Power meter */}
        {(isAiming || isDragging) && aimPower > 0.1 && (
          <View style={styles.powerMeterContainer}>
            <View style={styles.powerMeterBg}>
              <View style={[styles.powerMeterFill, { width: `${aimPower * 100}%` }]} />
            </View>
            <Text style={styles.powerLabel}>POWER</Text>
          </View>
        )}
      </View>

      {/* Joystick */}
      <Joystick
        onMove={handleJoystickMove}
        onRelease={handleJoystickRelease}
        disabled={gameState !== GAME_STATES.AIMING || isDragging}
      />

      {/* Instructions */}
      {gameState === GAME_STATES.AIMING && !isAiming && !isDragging && (
        <View style={styles.instructions}>
          <Text style={styles.instructionText}>Drag from the ball to aim and release to strike</Text>
        </View>
      )}

      {/* Stroke warning */}
      <View style={styles.strokeWarning}>
        <Text style={styles.strokeWarningText}>{strokes}/{courseData.maxStrokes}</Text>
      </View>

      {/* Result Modal */}
      <Modal visible={showResult} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalEmoji}>{isWin ? '🏆' : '😞'}</Text>
            <Text style={styles.modalTitle}>
              {isWin ? 'Hole Complete!' : 'Out of Strokes'}
            </Text>
            <Text style={styles.modalMessage}>{resultMessage}</Text>
            <Text style={styles.modalPar}>
              PAR: {levelData.par} | Your strokes: {strokes}
            </Text>

            <TouchableOpacity style={styles.modalButton} onPress={handleRetry}>
              <Text style={styles.modalButtonText}>TRY AGAIN</Text>
            </TouchableOpacity>

            {isWin && (
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonPrimary]}
                onPress={handleNextLevel}
              >
                <Text style={[styles.modalButtonText, styles.modalButtonTextPrimary]}>
                  BACK TO LEVELS
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.golfGreen,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.golfGreenDark,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.gold,
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.golfGreen,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.gold,
  },

  backButtonText: {
    fontSize: FONTS.size.lg,
    color: COLORS.gold,
    fontWeight: FONTS.weight.bold,
  },

  levelInfo: {
    alignItems: 'center',
  },

  levelName: {
    fontSize: FONTS.size.md,
    fontWeight: FONTS.weight.bold,
    color: COLORS.textPrimary,
  },

  levelPar: {
    fontSize: FONTS.size.sm,
    color: COLORS.gold,
    fontWeight: FONTS.weight.medium,
  },

  scoreContainer: {
    backgroundColor: COLORS.golfGreen,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: COLORS.gold,
    alignItems: 'center',
  },

  scoreLabel: {
    fontSize: FONTS.size.xs,
    color: COLORS.gold,
    fontWeight: FONTS.weight.semiBold,
  },

  scoreValue: {
    fontSize: FONTS.size.lg,
    color: COLORS.textPrimary,
    fontWeight: FONTS.weight.bold,
  },

  scoreOverPar: {
    color: '#e74c3c',
  },

  courseArea: {
    flex: 1,
    position: 'relative',
  },

  fairway: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    bottom: 20,
    backgroundColor: COLORS.fairway,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: COLORS.fairwayLight,
  },

  teeMarker: {
    position: 'absolute',
    bottom: 20,
    left: '50%',
    marginLeft: -25,
    width: 50,
    height: 30,
    backgroundColor: COLORS.ballWhite,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.gold,
  },

  teeText: {
    fontSize: FONTS.size.xs,
    fontWeight: FONTS.weight.bold,
    color: COLORS.golfGreenDark,
  },

  aimArrow: {
    position: 'absolute',
    height: 6,
    backgroundColor: COLORS.gold,
    borderRadius: 3,
    opacity: 0.8,
    transformOrigin: 'left center',
    marginLeft: 12,
  },

  dragLine: {
    position: 'absolute',
    height: 3,
    backgroundColor: COLORS.gold,
    borderRadius: 2,
    opacity: 0.6,
    transformOrigin: 'left center',
  },

  powerMeterContainer: {
    position: 'absolute',
    bottom: 80,
    left: '50%',
    marginLeft: -75,
    alignItems: 'center',
  },

  powerMeterBg: {
    width: 150,
    height: 20,
    backgroundColor: COLORS.golfGreenDark,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.gold,
    overflow: 'hidden',
  },

  powerMeterFill: {
    height: '100%',
    backgroundColor: COLORS.gold,
    borderRadius: 8,
  },

  powerLabel: {
    fontSize: FONTS.size.xs,
    color: COLORS.gold,
    fontWeight: FONTS.weight.bold,
    marginTop: 4,
  },

  instructions: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
  },

  instructionText: {
    fontSize: FONTS.size.sm,
    color: COLORS.textSecondary,
    backgroundColor: COLORS.overlay,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
  },

  strokeWarning: {
    position: 'absolute',
    top: 120,
    right: 30,
    backgroundColor: COLORS.overlay,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 10,
  },

  strokeWarningText: {
    fontSize: FONTS.size.xs,
    color: COLORS.textSecondary,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContent: {
    backgroundColor: COLORS.golfGreenDark,
    padding: SPACING.xxl,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.gold,
    minWidth: 280,
  },

  modalEmoji: {
    fontSize: 60,
    marginBottom: SPACING.md,
  },

  modalTitle: {
    fontSize: FONTS.size.xxl,
    fontWeight: FONTS.weight.bold,
    color: COLORS.gold,
    marginBottom: SPACING.sm,
  },

  modalMessage: {
    fontSize: FONTS.size.lg,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },

  modalPar: {
    fontSize: FONTS.size.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.lg,
  },

  modalButton: {
    backgroundColor: COLORS.golfGreen,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: COLORS.fairway,
    alignItems: 'center',
    marginTop: SPACING.sm,
    minWidth: 200,
  },

  modalButtonPrimary: {
    backgroundColor: COLORS.buttonPrimary,
    borderColor: COLORS.goldDark,
  },

  modalButtonText: {
    fontSize: FONTS.size.md,
    fontWeight: FONTS.weight.bold,
    color: COLORS.textPrimary,
    letterSpacing: 1,
  },

  modalButtonTextPrimary: {
    color: COLORS.golfGreenDark,
  },
});

export default GameScreen;
