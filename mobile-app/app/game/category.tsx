import React from 'react'
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Dimensions } from 'react-native'
import { haptics } from '../../src/lib/haptics'
import { LinearGradient } from 'expo-linear-gradient'
import { ScreenWrapper } from '../../src/components/ui/ScreenWrapper'
import { AnimatedPressable } from '../../src/components/ui/AnimatedPressable'
import { router } from 'expo-router'
import { colors, spacing, fontSize, radius } from '../../src/constants/theme'
import { CATEGORIES } from '../../src/constants/categories'
import { useGameStore } from '../../src/store/gameStore'
import { useCreateRound } from '../../src/hooks/useRound'
import { ArrowLeft } from 'phosphor-react-native'
import { getClassicProgressionMix } from '../../src/utils/difficultyMix'
import { GAME_CONFIG } from '../../src/constants/game'
import { CategoryBadge } from '../../src/components/ui/CategoryBadge'
import { ErrorState } from '../../src/components/ui/ErrorState'

const CARD_WIDTH = (Dimensions.get('window').width - spacing.lg * 2 - spacing.md) / 2

export default function CategoryScreen() {
  const setCategory = useGameStore((s) => s.setCategory)
  const setDifficulty = useGameStore((s) => s.setDifficulty)
  const createRound = useCreateRound()

  const handleSelect = async (categoryId: typeof CATEGORIES[0]['id']) => {
    if (createRound.isPending) return
    haptics.confirm()
    setCategory(categoryId)
    setDifficulty('easy')
    try {
      await createRound.mutateAsync({ category: categoryId, difficulty: 'easy', difficultyMix: getClassicProgressionMix(0, GAME_CONFIG.QUESTIONS_PER_ROUND) })
      router.push('/game/play')
    } catch (error) {
      console.error('Failed to create round:', error)
    }
  }

  return (
    <ScreenWrapper>
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <AnimatedPressable style={styles.back} onPress={() => router.back()} accessibilityLabel="Go back">
            <ArrowLeft weight="bold" size={24} color={colors.textPrimary} />
          </AnimatedPressable>
        </View>

        <Text style={styles.title}>Choose Category</Text>
        <Text style={styles.subtitle}>What do you want to be tested on?</Text>

        <View style={styles.grid}>
          {/* Coming-soon tiles stay hidden for the App Store build: App Review
              rejects placeholder content (2.1), and one of them names a
              third-party franchise (5.2.1). */}
          {CATEGORIES.filter((cat) => !cat.modeOnly && !cat.comingSoon).map((cat) => {
            const isDisabled = cat.comingSoon || createRound.isPending
            return (
              <AnimatedPressable
                key={cat.id}
                style={[
                  styles.card,
                  { width: CARD_WIDTH },
                  cat.comingSoon && styles.cardDisabled,
                ]}
                onPress={() => !cat.comingSoon && handleSelect(cat.id)}
                disabled={isDisabled}
                activeOpacity={cat.comingSoon ? 1 : 0.8}
              >
                {/* Color gradient background */}
                <LinearGradient
                  colors={cat.comingSoon ? ['#33333322', '#33333308'] : [
                    `${cat.color}33`,
                    `${cat.color}08`,
                  ]}
                  style={StyleSheet.absoluteFill}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                />

                {/* Top accent line */}
                <LinearGradient
                  colors={cat.comingSoon ? ['#666666', '#66666600'] : [
                    cat.color,
                    `${cat.color}00`,
                  ]}
                  style={styles.topLine}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                />

                {/* Coming Soon badge */}
                {cat.comingSoon && (
                  <View style={[styles.badge, styles.comingSoonBadge]}>
                    <Text style={[styles.badgeText, styles.comingSoonBadgeText]}>Coming Soon</Text>
                  </View>
                )}

                {/* Category mark */}
                <View style={[styles.badgeIcon, cat.comingSoon && styles.badgeIconDisabled]}>
                  <CategoryBadge category={cat} size={46} muted={cat.comingSoon} />
                </View>

                {/* Label + description */}
                <Text style={[styles.label, cat.comingSoon && styles.labelDisabled]}>
                  {cat.label}
                </Text>
                <Text
                  style={[
                    styles.description,
                    cat.comingSoon && styles.descriptionDisabled,
                  ]}
                  numberOfLines={2}
                >
                  {cat.description}
                </Text>

                {/* Loading spinner */}
                {createRound.isPending && !cat.comingSoon && (
                  <ActivityIndicator style={styles.spinner} size="small" color={cat.color} />
                )}
              </AnimatedPressable>
            )
          })}
        </View>

        {createRound.isError && (
          <ErrorState
            message={createRound.error?.message || 'Could not start the round.'}
            onRetry={() => createRound.reset()}
          />
        )}
      </ScrollView>
    </ScreenWrapper>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  topRow: { flexDirection: 'row', alignItems: 'center' },
  back: { padding: spacing.sm, alignSelf: 'flex-start', marginBottom: spacing.xs },
  title: { fontSize: fontSize.xxxl, fontWeight: '800', color: colors.textPrimary },
  subtitle: { fontSize: fontSize.md, color: colors.textSecondary, marginTop: -spacing.sm },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.xl,
    padding: spacing.lg,
    paddingTop: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    gap: spacing.xs,
    minHeight: 170,
  },
  topLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radius.full,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    marginBottom: spacing.xs,
  },
  badgeText: {
    fontSize: fontSize.xs,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  badgeIcon: {
    marginTop: spacing.xs,
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: fontSize.md,
    fontWeight: '800',
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },
  description: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    lineHeight: 16,
  },
  cardDisabled: {
    opacity: 0.5,
    borderColor: colors.border,
  },
  comingSoonBadge: {
    backgroundColor: '#66666622',
    borderColor: '#66666644',
  },
  comingSoonBadgeText: {
    color: '#999999',
  },
  badgeIconDisabled: {
    opacity: 0.6,
  },
  labelDisabled: {
    color: colors.textSecondary,
  },
  descriptionDisabled: {
    color: colors.textDisabled,
  },
  spinner: { marginTop: spacing.xs },
})
