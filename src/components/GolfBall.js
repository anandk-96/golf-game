import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

const BALL_SIZE = 24;

const GolfBall = ({ x, y, isMoving = false }) => {
  return (
    <View
      style={[
        styles.container,
        {
          left: x - BALL_SIZE / 2,
          top: y - BALL_SIZE / 2,
        },
        isMoving && styles.moving,
      ]}
    >
      {/* Ball shadow */}
      <View style={styles.shadow} />
      
      {/* Main ball */}
      <View style={styles.ball}>
        {/* Dimples */}
        <View style={[styles.dimple, styles.dimple1]} />
        <View style={[styles.dimple, styles.dimple2]} />
        <View style={[styles.dimple, styles.dimple3]} />
        <View style={[styles.dimple, styles.dimple4]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: BALL_SIZE,
    height: BALL_SIZE,
    zIndex: 100,
  },

  moving: {
    // Slight scale up when moving
  },

  shadow: {
    position: 'absolute',
    bottom: -3,
    left: 4,
    width: BALL_SIZE - 4,
    height: BALL_SIZE - 4,
    borderRadius: (BALL_SIZE - 4) / 2,
    backgroundColor: COLORS.ballShadow,
    opacity: 0.5,
  },

  ball: {
    width: BALL_SIZE,
    height: BALL_SIZE,
    borderRadius: BALL_SIZE / 2,
    backgroundColor: COLORS.ballWhite,
    borderWidth: 1,
    borderColor: COLORS.grayLight,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.black,
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },

  dimple: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.grayLight,
    opacity: 0.4,
  },

  dimple1: {
    top: 5,
    left: 8,
  },

  dimple2: {
    top: 12,
    left: 15,
  },

  dimple3: {
    top: 16,
    left: 5,
  },

  dimple4: {
    top: 8,
    left: 12,
  },
});

export default GolfBall;
