import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

const Hole = ({ x, y, radius = 20 }) => {
  return (
    <View
      style={[
        styles.container,
        {
          left: x - radius,
          top: y - radius,
          width: radius * 2,
          height: radius * 2,
          borderRadius: radius,
        },
      ]}
    >
      {/* Outer ring */}
      <View
        style={[
          styles.outerRing,
          {
            width: radius * 2,
            height: radius * 2,
            borderRadius: radius,
          },
        ]}
      />
      {/* Inner hole */}
      <View
        style={[
          styles.innerHole,
          {
            width: radius * 1.4,
            height: radius * 1.4,
            borderRadius: radius * 0.7,
          },
        ]}
      />
      {/* Flag pole */}
      <View style={styles.flagPole} />
      {/* Flag */}
      <View style={styles.flag} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },

  outerRing: {
    position: 'absolute',
    backgroundColor: COLORS.holeRing,
    borderWidth: 3,
    borderColor: COLORS.gold,
  },

  innerHole: {
    position: 'absolute',
    backgroundColor: COLORS.hole,
  },

  flagPole: {
    position: 'absolute',
    top: -30,
    left: '50%',
    width: 3,
    height: 35,
    backgroundColor: COLORS.gold,
    marginLeft: -1.5,
  },

  flag: {
    position: 'absolute',
    top: -30,
    left: '50%',
    width: 25,
    height: 15,
    backgroundColor: COLORS.golfGreenDark,
    marginLeft: 1.5,
    borderTopRightRadius: 3,
    borderBottomRightRadius: 3,
  },
});

export default Hole;
