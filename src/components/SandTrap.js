import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

const SandTrap = ({ x, y, width, height }) => {
  return (
    <View
      style={[
        styles.container,
        {
          left: x,
          top: y,
          width,
          height,
          borderRadius: Math.min(width, height) / 2,
        },
      ]}
    >
      {/* Sand pattern dots */}
      <View style={[styles.dot, styles.dot1]} />
      <View style={[styles.dot, styles.dot2]} />
      <View style={[styles.dot, styles.dot3]} />
      <View style={[styles.dot, styles.dot4]} />
      <View style={[styles.dot, styles.dot5]} />
      <View style={[styles.dot, styles.dot6]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    backgroundColor: COLORS.sand,
    borderWidth: 2,
    borderColor: COLORS.sandLight,
    overflow: 'hidden',
    shadowColor: COLORS.black,
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },

  dot: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.sandLight,
    opacity: 0.6,
  },

  dot1: {
    top: 8,
    left: 12,
  },

  dot2: {
    top: 20,
    left: 30,
  },

  dot3: {
    top: 35,
    left: 15,
  },

  dot4: {
    top: 10,
    right: 10,
  },

  dot5: {
    top: 25,
    right: 20,
  },

  dot6: {
    bottom: 10,
    left: 25,
  },
});

export default SandTrap;
