import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { commonStyles } from '../styles/commonStyles';

const { width, height } = Dimensions.get('window');

const StartScreen = ({ navigation }) => {
  const handleStartPress = () => {
    navigation.navigate('LevelSelection');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Background Pattern */}
      <View style={styles.backgroundPattern}>
        {/* Fairway lines */}
        {[...Array(8)].map((_, index) => (
          <View
            key={index}
            style={[
              styles.fairwayLine,
              {
                top: index * 80 + 40,
                left: index % 2 === 0 ? 20 : -20,
                width: width + 40,
              },
            ]}
          />
        ))}
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Golf Ball Icon */}
        <View style={styles.golfBallContainer}>
          <View style={styles.golfBall}>
            <View style={styles.golfBallDimple} />
            <View style={[styles.golfBallDimple, styles.dimple2]} />
            <View style={[styles.golfBallDimple, styles.dimple3]} />
          </View>
        </View>

        {/* Game Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>GOLF</Text>
          <Text style={styles.subtitle}>CHALLENGE</Text>
        </View>

        {/* Tagline */}
        <Text style={styles.tagline}>
          Aim. Swing. Score.
        </Text>

        {/* Start Button */}
        <TouchableOpacity
          style={styles.startButton}
          onPress={handleStartPress}
          activeOpacity={0.8}
        >
          <Text style={styles.startButtonText}>START</Text>
        </TouchableOpacity>

        {/* Decorative Elements */}
        <View style={styles.decorativeContainer}>
          <View style={styles.flagContainer}>
            <View style={styles.flagPole} />
            <View style={styles.flag} />
          </View>
          <Text style={styles.instructionText}>
            Tap to begin your journey
          </Text>
        </View>
      </View>

      {/* Bottom Decoration */}
      <View style={styles.bottomDecoration}>
        <View style={styles.grassPatch} />
        <View style={[styles.grassPatch, styles.grassPatch2]} />
        <View style={[styles.grassPatch, styles.grassPatch3]} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.golfGreen,
  },

  backgroundPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },

  fairwayLine: {
    position: 'absolute',
    height: 30,
    backgroundColor: COLORS.fairway,
    opacity: 0.3,
    transform: [{ rotate: '-5deg' }],
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },

  golfBallContainer: {
    marginBottom: SPACING.xl,
  },

  golfBall: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.ballWhite,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.black,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
    borderWidth: 2,
    borderColor: COLORS.grayLight,
  },

  golfBallDimple: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.grayLight,
    opacity: 0.5,
    top: 20,
    left: 25,
  },

  dimple2: {
    top: 45,
    left: 50,
    width: 10,
    height: 10,
    borderRadius: 5,
  },

  dimple3: {
    top: 35,
    left: 15,
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  titleContainer: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },

  title: {
    fontSize: FONTS.size.title,
    fontWeight: FONTS.weight.bold,
    color: COLORS.textPrimary,
    textShadowColor: COLORS.golfGreenDark,
    textShadowOffset: { width: 4, height: 4 },
    textShadowRadius: 0,
    letterSpacing: 8,
  },

  subtitle: {
    fontSize: FONTS.size.xxxl,
    fontWeight: FONTS.weight.bold,
    color: COLORS.gold,
    textShadowColor: COLORS.golfGreenDark,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
    letterSpacing: 6,
    marginTop: -10,
  },

  tagline: {
    fontSize: FONTS.size.lg,
    fontWeight: FONTS.weight.medium,
    color: COLORS.textSecondary,
    letterSpacing: 4,
    marginBottom: SPACING.xxl,
    fontStyle: 'italic',
  },

  startButton: {
    backgroundColor: COLORS.buttonPrimary,
    paddingHorizontal: SPACING.xxxl,
    paddingVertical: SPACING.md,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: COLORS.goldDark,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },

  startButtonText: {
    fontSize: FONTS.size.xxl,
    fontWeight: FONTS.weight.bold,
    color: COLORS.golfGreenDark,
    letterSpacing: 4,
  },

  decorativeContainer: {
    alignItems: 'center',
    marginTop: SPACING.xxl,
  },

  flagContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },

  flagPole: {
    width: 4,
    height: 60,
    backgroundColor: COLORS.gold,
    borderRadius: 2,
  },

  flag: {
    width: 40,
    height: 25,
    backgroundColor: COLORS.golfGreenDark,
    marginLeft: -2,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
    borderLeftWidth: 0,
  },

  instructionText: {
    fontSize: FONTS.size.sm,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
    opacity: 0.8,
  },

  bottomDecoration: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingBottom: SPACING.xl,
  },

  grassPatch: {
    width: 60,
    height: 20,
    backgroundColor: COLORS.fairway,
    borderRadius: 20,
    opacity: 0.5,
  },

  grassPatch2: {
    width: 40,
    height: 15,
    backgroundColor: COLORS.fairwayLight,
    opacity: 0.4,
  },

  grassPatch3: {
    width: 50,
    height: 18,
    backgroundColor: COLORS.fairway,
    opacity: 0.3,
  },
});

export default StartScreen;
