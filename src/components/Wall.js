import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

const Wall = ({ x, y, width, height, rotation = 0 }) => {
  return (
    <View
      style={[
        styles.container,
        {
          left: x,
          top: y,
          width,
          height,
          transform: [{ rotate: `${rotation}deg` }],
        },
      ]}
    >
      {/* Brick pattern */}
      <View style={[styles.brick, styles.brick1]} />
      <View style={[styles.brick, styles.brick2]} />
      <View style={[styles.brick, styles.brick3]} />
      <View style={[styles.brick, styles.brick4]} />
      <View style={[styles.brick, styles.brick5]} />
      <View style={[styles.brick, styles.brick6]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    backgroundColor: COLORS.wall,
    borderWidth: 2,
    borderColor: COLORS.wallLight,
    overflow: 'hidden',
    shadowColor: COLORS.black,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },

  brick: {
    position: 'absolute',
    backgroundColor: COLORS.wallLight,
    opacity: 0.4,
  },

  brick1: {
    top: 2,
    left: 2,
    width: '40%',
    height: '45%',
  },

  brick2: {
    top: 2,
    right: 2,
    width: '50%',
    height: '45%',
  },

  brick3: {
    top: '50%',
    left: 2,
    width: '55%',
    height: '48%',
  },

  brick4: {
    top: '50%',
    right: 2,
    width: '40%',
    height: '48%',
  },

  brick5: {
    top: '25%',
    left: '45%',
    width: '50%',
    height: '25%',
  },

  brick6: {
    bottom: 2,
    right: '45%',
    width: '50%',
    height: '25%',
  },
});

export default Wall;
