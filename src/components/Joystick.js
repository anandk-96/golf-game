import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  StyleSheet,
  PanResponder,
  Dimensions,
} from 'react-native';
import { COLORS } from '../constants/theme';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const JOYSTICK_SIZE = 120;
const KNOB_SIZE = 50;
const JOYSTICK_PADDING = 20;

const Joystick = ({ onMove, onRelease, disabled = false }) => {
  const [knobPosition, setKnobPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const basePosition = useRef({ x: 0, y: 0 });

  const calculateJoystickPosition = (dx, dy) => {
    const maxDistance = (JOYSTICK_SIZE - KNOB_SIZE) / 2 - 5;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance > maxDistance) {
      const angle = Math.atan2(dy, dx);
      return {
        x: Math.cos(angle) * maxDistance,
        y: Math.sin(angle) * maxDistance,
      };
    }
    return { x: dx, y: dy };
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !disabled,
      onMoveShouldSetPanResponder: () => !disabled,
      
      onPanResponderGrant: (evt) => {
        if (disabled) return;
        setIsDragging(true);
        // Store initial position relative to joystick center
        const { pageX, pageY } = evt.nativeEvent;
        basePosition.current = { x: pageX, y: pageY };
        setKnobPosition({ x: 0, y: 0 });
      },
      
      onPanResponderMove: (evt) => {
        if (disabled) return;
        const { pageX, pageY } = evt.nativeEvent;
        const dx = pageX - basePosition.current.x;
        const dy = pageY - basePosition.current.y;
        
        const position = calculateJoystickPosition(dx, dy);
        setKnobPosition(position);
        
        // Calculate normalized direction and power
        const distance = Math.sqrt(position.x * position.x + position.y * position.y);
        const maxDistance = (JOYSTICK_SIZE - KNOB_SIZE) / 2 - 5;
        const power = distance / maxDistance;
        
        if (onMove) {
          onMove({
            direction: {
              x: position.x / maxDistance,
              y: position.y / maxDistance,
            },
            power: Math.min(power, 1),
            isAiming: true,
          });
        }
      },
      
      onPanResponderRelease: () => {
        if (disabled) return;
        setIsDragging(false);
        setKnobPosition({ x: 0, y: 0 });
        
        if (onRelease) {
          onRelease();
        }
      },
      
      onPanResponderTerminate: () => {
        if (disabled) return;
        setIsDragging(false);
        setKnobPosition({ x: 0, y: 0 });
        
        if (onRelease) {
          onRelease();
        }
      },
    })
  ).current;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.joystickBase,
          disabled && styles.joystickDisabled,
        ]}
        {...panResponder.panHandlers}
      >
        <View
          style={[
            styles.joystickKnob,
            {
              transform: [
                { translateX: knobPosition.x },
                { translateY: knobPosition.y },
              ],
            },
            isDragging && styles.joystickKnobActive,
          ]}
        />
        
        {/* Direction indicator */}
        {isDragging && (
          <View
            style={[
              styles.directionLine,
              {
                transform: [
                  { rotate: `${Math.atan2(knobPosition.y, knobPosition.x)}rad` },
                ],
                width: Math.sqrt(knobPosition.x * knobPosition.x + knobPosition.y * knobPosition.y),
              },
            ]}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 30,
    left: JOYSTICK_PADDING,
  },

  joystickBase: {
    width: JOYSTICK_SIZE,
    height: JOYSTICK_SIZE,
    borderRadius: JOYSTICK_SIZE / 2,
    backgroundColor: 'rgba(26, 95, 46, 0.7)',
    borderWidth: 3,
    borderColor: COLORS.gold,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },

  joystickDisabled: {
    opacity: 0.5,
  },

  joystickKnob: {
    width: KNOB_SIZE,
    height: KNOB_SIZE,
    borderRadius: KNOB_SIZE / 2,
    backgroundColor: COLORS.gold,
    borderWidth: 2,
    borderColor: COLORS.goldDark,
    shadowColor: COLORS.black,
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },

  joystickKnobActive: {
    backgroundColor: COLORS.goldLight,
    transform: [{ scale: 1.1 }],
  },

  directionLine: {
    position: 'absolute',
    left: JOYSTICK_SIZE / 2,
    top: JOYSTICK_SIZE / 2 - 2,
    height: 4,
    backgroundColor: COLORS.fairwayLight,
    borderRadius: 2,
    originX: 0,
    originY: 2,
  },
});

export default Joystick;
