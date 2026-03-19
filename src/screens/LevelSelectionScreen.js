import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';
import { COLORS, FONTS, SPACING, LEVELS } from '../constants/theme';

const { width } = Dimensions.get('window');

const LevelSelectionScreen = ({ navigation }) => {
  const handleLevelPress = (level) => {
    navigation.navigate('Game', { level });
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return COLORS.fairwayLight;
      case 'Medium':
        return COLORS.gold;
      case 'Hard':
        return COLORS.sand;
      case 'Expert':
        return '#e74c3c';
      default:
        return COLORS.textSecondary;
    }
  };

  const getLevelIcon = (levelId) => {
    switch (levelId) {
      case 1:
        return '🏌️';
      case 2:
        return '🏖️';
      case 3:
        return '🌊';
      case 4:
        return '🧱';
      case 5:
        return '🏆';
      default:
        return '⛳';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Background */}
      <View style={styles.background}>
        {/* Decorative fairway stripes */}
        {[...Array(6)].map((_, index) => (
          <View
            key={index}
            style={[
              styles.decorativeStripe,
              {
                top: index * 120 + 50,
                left: index % 2 === 0 ? -30 : width - 50,
                width: 100,
                height: 60,
                transform: [{ rotate: index % 2 === 0 ? '30deg' : '-30deg' }],
              },
            ]}
          />
        ))}
      </View>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>SELECT LEVEL</Text>
          <Text style={styles.headerSubtitle}>Choose your course</Text>
        </View>
        <View style={styles.headerSpacer} />
      </View>

      {/* Levels List */}
      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {LEVELS.map((level, index) => (
          <TouchableOpacity
            key={level.id}
            style={[
              styles.levelCard,
              index === 0 && styles.levelCardFirst,
            ]}
            onPress={() => handleLevelPress(level)}
            activeOpacity={0.8}
          >
            {/* Level Number Badge */}
            <View style={styles.levelBadge}>
              <Text style={styles.levelBadgeText}>{level.id}</Text>
            </View>

            {/* Level Info */}
            <View style={styles.levelInfo}>
              <View style={styles.levelHeader}>
                <Text style={styles.levelIcon}>{getLevelIcon(level.id)}</Text>
                <Text style={styles.levelName}>{level.name}</Text>
              </View>
              
              <Text style={styles.levelDescription}>
                {level.description}
              </Text>

              <View style={styles.levelMeta}>
                <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(level.difficulty) }]}>
                  <Text style={styles.difficultyText}>{level.difficulty}</Text>
                </View>
                <View style={styles.parContainer}>
                  <Text style={styles.parLabel}>PAR</Text>
                  <Text style={styles.parValue}>{level.par}</Text>
                </View>
              </View>
            </View>

            {/* Arrow Indicator */}
            <View style={styles.arrowContainer}>
              <Text style={styles.arrow}>▶</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.totalLevelsContainer}>
          <Text style={styles.totalLevelsText}>
            {LEVELS.length} Courses Available
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.golfGreen,
  },

  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  decorativeStripe: {
    position: 'absolute',
    backgroundColor: COLORS.fairway,
    opacity: 0.15,
    borderRadius: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.golfGreenDark,
  },

  backButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.golfGreenDark,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.gold,
  },

  backButtonText: {
    fontSize: FONTS.size.xxl,
    color: COLORS.gold,
    fontWeight: FONTS.weight.bold,
  },

  headerTitleContainer: {
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: FONTS.size.xl,
    fontWeight: FONTS.weight.bold,
    color: COLORS.textPrimary,
    letterSpacing: 3,
  },

  headerSubtitle: {
    fontSize: FONTS.size.sm,
    color: COLORS.gold,
    letterSpacing: 2,
    marginTop: 2,
  },

  headerSpacer: {
    width: 50,
  },

  scrollContainer: {
    flex: 1,
  },

  scrollContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
  },

  levelCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.golfGreenLight,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 2,
    borderColor: COLORS.fairway,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },

  levelCardFirst: {
    borderColor: COLORS.gold,
    borderWidth: 3,
  },

  levelBadge: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.gold,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
    borderWidth: 2,
    borderColor: COLORS.goldDark,
  },

  levelBadgeText: {
    fontSize: FONTS.size.xl,
    fontWeight: FONTS.weight.bold,
    color: COLORS.golfGreenDark,
  },

  levelInfo: {
    flex: 1,
  },

  levelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },

  levelIcon: {
    fontSize: 24,
    marginRight: SPACING.sm,
  },

  levelName: {
    fontSize: FONTS.size.lg,
    fontWeight: FONTS.weight.bold,
    color: COLORS.textPrimary,
  },

  levelDescription: {
    fontSize: FONTS.size.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },

  levelMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  difficultyBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: SPACING.md,
  },

  difficultyText: {
    fontSize: FONTS.size.xs,
    fontWeight: FONTS.weight.bold,
    color: COLORS.golfGreenDark,
  },

  parContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.golfGreenDark,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.gold,
  },

  parLabel: {
    fontSize: FONTS.size.xs,
    color: COLORS.gold,
    fontWeight: FONTS.weight.semiBold,
    marginRight: 4,
  },

  parValue: {
    fontSize: FONTS.size.sm,
    color: COLORS.textPrimary,
    fontWeight: FONTS.weight.bold,
  },

  arrowContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  arrow: {
    fontSize: FONTS.size.lg,
    color: COLORS.gold,
  },

  footer: {
    padding: SPACING.md,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.golfGreenDark,
  },

  totalLevelsContainer: {
    backgroundColor: COLORS.golfGreenDark,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.fairway,
  },

  totalLevelsText: {
    fontSize: FONTS.size.sm,
    color: COLORS.textSecondary,
    fontWeight: FONTS.weight.medium,
  },
});

export default LevelSelectionScreen;
