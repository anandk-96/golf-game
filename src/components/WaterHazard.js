import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

const WaterHazard = ({ x, y, width, height }) => {
  return (
    <View
      style={[
        styles.container,
        {
          left: x,
          top: y,
          width,
          height,
          borderRadius: Math.min(width, height) / 3,
        },
      ]}
    >
      {/* Wave pattern */}
      <View style={[styles.wave, styles.wave1]} />
      <View style={[styles.wave, styles.wave2]} />
      <View style={[styles.wave, styles.wave3]} />
      
      {/* Reflection shimmer */}
      <View style={[styles.shimmer, styles.shimmer1]} />
      <View style={[styles.shimmer, styles.shimmer2]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    backgroundColor: COLORS.water,
    borderWidth: 2,
    borderColor: COLORS.waterLight,
    overflow: 'hidden',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },

  wave: {
    position: 'absolute',
    height: 4,
    backgroundColor: COLORS.waterLight,
    borderRadius: 2,
    opacity: 0.5,
  },

  wave1: {
    top: '20%',
    left: '10%',
    width: '60%',
  },

  wave2: {
    top: '45%',
    left: '20%',
    width: '50%',
  },

  wave3: {
    top: '70%',
    left: '15%',
    width: '55%',
  },

  shimmer: {
    position: 'absolute',
    backgroundColor: COLORS.white,
    opacity: 0.3,
    borderRadius: 4,
  },

  shimmer1: {
    top: 8,
    left: 15,
    width: 20,
    height: 8,
  },

  shimmer2: {
    bottom: 10,
    right: 12,
    width: 15,
    height: 6,
  },
});

export default WaterHazard;
