import { StyleSheet, Dimensions } from 'react-native';
import { COLORS, FONTS, SPACING } from '../constants/theme';

const { width, height } = Dimensions.get('window');

export const commonStyles = StyleSheet.create({
  // Container styles
  container: {
    flex: 1,
    backgroundColor: COLORS.golfGreen,
  },
  
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.golfGreen,
  },
  
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.golfGreen,
    padding: SPACING.lg,
  },
  
  // Background pattern
  backgroundPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.1,
  },
  
  // Title styles
  title: {
    fontSize: FONTS.size.title,
    fontWeight: FONTS.weight.bold,
    color: COLORS.textPrimary,
    textAlign: 'center',
    textShadowColor: COLORS.golfGreenDark,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
    letterSpacing: 4,
  },
  
  subtitle: {
    fontSize: FONTS.size.xl,
    fontWeight: FONTS.weight.medium,
    color: COLORS.gold,
    textAlign: 'center',
    marginTop: SPACING.sm,
    letterSpacing: 2,
  },
  
  // Button styles
  buttonPrimary: {
    backgroundColor: COLORS.buttonPrimary,
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.md,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: COLORS.goldDark,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  
  buttonPrimaryText: {
    fontSize: FONTS.size.lg,
    fontWeight: FONTS.weight.bold,
    color: COLORS.golfGreenDark,
    textAlign: 'center',
    letterSpacing: 2,
  },
  
  buttonSecondary: {
    backgroundColor: COLORS.buttonSecondary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: COLORS.golfGreenDark,
  },
  
  buttonSecondaryText: {
    fontSize: FONTS.size.md,
    fontWeight: FONTS.weight.semiBold,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  
  // Card styles
  card: {
    backgroundColor: COLORS.golfGreenLight,
    borderRadius: 16,
    padding: SPACING.lg,
    borderWidth: 2,
    borderColor: COLORS.fairway,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  
  // Text styles
  textPrimary: {
    fontSize: FONTS.size.md,
    fontWeight: FONTS.weight.regular,
    color: COLORS.textPrimary,
  },
  
  textSecondary: {
    fontSize: FONTS.size.sm,
    fontWeight: FONTS.weight.regular,
    color: COLORS.textSecondary,
  },
  
  textGold: {
    fontSize: FONTS.size.md,
    fontWeight: FONTS.weight.semiBold,
    color: COLORS.gold,
  },
  
  // Score/Stroke display
  scoreContainer: {
    backgroundColor: COLORS.golfGreenDark,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: COLORS.gold,
  },
  
  scoreText: {
    fontSize: FONTS.size.lg,
    fontWeight: FONTS.weight.bold,
    color: COLORS.gold,
    textAlign: 'center',
  },
  
  // Hole marker
  holeMarker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.hole,
    borderWidth: 2,
    borderColor: COLORS.gold,
  },
  
  // Ball marker
  ballMarker: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.ballWhite,
    borderWidth: 1,
    borderColor: COLORS.grayDark,
    shadowColor: COLORS.black,
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
});

export const screenDimensions = {
  width,
  height,
};

export default commonStyles;
