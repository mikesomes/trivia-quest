import React, { useState } from 'react'
import { View, Text, StyleSheet, Switch, Alert, ActivityIndicator } from 'react-native'
import { router } from 'expo-router'
import { useQueryClient } from '@tanstack/react-query'
import { ScreenWrapper } from '../src/components/ui/ScreenWrapper'
import { AnimatedPressable } from '../src/components/ui/AnimatedPressable'
import { AppIcon } from '../src/components/ui/AppIcon'
import { colors, spacing, fontSize, radius } from '../src/constants/theme'
import { useSoundMuted } from '../src/hooks/useSoundMuted'
import { setSoundMuted } from '../src/lib/sound'
import { deleteAccountAndReset } from '../src/lib/deleteAccount'

export default function SettingsScreen() {
  const muted = useSoundMuted()
  const queryClient = useQueryClient()
  const [deleting, setDeleting] = useState(false)

  const runDelete = async () => {
    setDeleting(true)
    try {
      await deleteAccountAndReset(queryClient)
      router.replace('/')
    } catch {
      setDeleting(false)
      Alert.alert('Could not delete account', 'Check your connection and try again.')
    }
  }

  const confirmDelete = () => {
    Alert.alert(
      'Delete account?',
      'This permanently deletes your name, scores, XP, coins, achievements and all gameplay history. It cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: runDelete },
      ]
    )
  }

  return (
    <ScreenWrapper>
      <View style={styles.topRow}>
        <AnimatedPressable style={styles.back} onPress={() => router.back()} accessibilityLabel="Go back">
          <AppIcon name="back" size={24} />
        </AnimatedPressable>
      </View>

      <Text style={styles.title}>Settings</Text>

      <View style={styles.row}>
        <View style={styles.rowLabel}>
          <AppIcon name={muted ? 'soundOff' : 'soundOn'} size="md" />
          <Text style={styles.rowLabelText}>Sound</Text>
        </View>
        <Switch
          value={!muted}
          onValueChange={(enabled) => setSoundMuted(!enabled)}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor={colors.textPrimary}
        />
      </View>

      <Text style={styles.sectionLabel}>Account</Text>
      <AnimatedPressable
        style={styles.row}
        onPress={confirmDelete}
        disabled={deleting}
        accessibilityRole="button"
        accessibilityLabel="Delete account"
        accessibilityHint="Permanently deletes your account and all gameplay data"
      >
        <Text style={styles.dangerText}>Delete Account</Text>
        {deleting && <ActivityIndicator color={colors.incorrect} />}
      </AnimatedPressable>
      <Text style={styles.hint}>
        Permanently removes your name, scores and progress. You'll start over as a new player.
      </Text>
    </ScreenWrapper>
  )
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', paddingHorizontal: spacing.lg, paddingTop: spacing.sm },
  back: { padding: spacing.sm, marginLeft: -spacing.sm },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: '900',
    color: colors.textPrimary,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    fontSize: fontSize.sm,
    fontWeight: '700',
    color: colors.textMuted,
    textTransform: 'uppercase',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bgCard,
  },
  rowLabel: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  rowLabelText: { fontSize: fontSize.md, fontWeight: '700', color: colors.textPrimary },
  dangerText: { fontSize: fontSize.md, fontWeight: '700', color: colors.incorrect },
  hint: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.sm,
  },
})
