import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Theme } from '../../../theme/theme';
import { GlassContainer } from '../../../components/shared/GlassContainer';
import { Typography } from '../../../components/shared/Typography';
import { ActionButton } from '../../../components/shared/ActionButton';

export const PracticeScreen = () => {
  return (
    <LinearGradient colors={Theme.colors.background as any} style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Typography variant="h1" bold>Adaptive <Typography color={Theme.colors.primary} variant="h1" bold>Practice</Typography></Typography>
          <Typography color="secondary">Spaced Repetition Engine</Typography>
        </View>

        <GlassContainer style={styles.emptyState}>
          <Typography variant="subtitle" bold align="center">No words due for review</Typography>
          <Typography color="secondary" align="center" style={styles.emptyDesc}>
            Intercept new words from the Learn sector to start your training cycle.
          </Typography>
        </GlassContainer>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: Theme.spacing.lg },
  header: { marginTop: 40, marginBottom: Theme.spacing.xl },
  emptyState: { padding: Theme.spacing.xl, alignItems: 'center', marginTop: 100 },
  emptyDesc: { marginTop: 12 },
});
