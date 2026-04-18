import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Theme } from '../../../theme/theme';
import { GlassContainer } from '../../../components/shared/GlassContainer';
import { Typography } from '../../../components/shared/Typography';
import { useStore } from '../../../store/useStore';

export const ProfileScreen = () => {
  const { xp, level } = useStore();

  return (
    <LinearGradient colors={Theme.colors.background as any} style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Typography variant="h1" bold>Agent <Typography color={Theme.colors.primary} variant="h1" bold>Profile</Typography></Typography>
        </View>

        <GlassContainer style={styles.profileCard}>
          <View style={styles.avatarContainer}>
             <View style={styles.avatarPlaceholder} />
             <View style={styles.onlineBadge} />
          </View>
          <Typography variant="h2" bold style={styles.name}>Matrix User #772</Typography>
          <Typography color="secondary" style={styles.rank}>Syllabus Specialist</Typography>
        </GlassContainer>

        <View style={styles.statsGrid}>
          <GlassContainer style={styles.statBox}>
            <Typography variant="caption" color="secondary" bold uppercase>Current Level</Typography>
            <Typography variant="h1" bold color={Theme.colors.primary}>{level}</Typography>
          </GlassContainer>
          <GlassContainer style={styles.statBox}>
            <Typography variant="caption" color="secondary" bold uppercase>Experience (XP)</Typography>
            <Typography variant="h1" bold color={Theme.colors.success}>{xp}</Typography>
          </GlassContainer>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: Theme.spacing.lg },
  header: { marginTop: 40, marginBottom: Theme.spacing.xl },
  profileCard: { padding: Theme.spacing.xl, alignItems: 'center', marginBottom: Theme.spacing.lg },
  avatarContainer: { width: 100, height: 100, marginBottom: Theme.spacing.md },
  avatarPlaceholder: { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.1)', borderWidth: 2, borderColor: Theme.colors.primary },
  onlineBadge: { position: 'absolute', bottom: 5, right: 5, width: 20, height: 20, borderRadius: 10, backgroundColor: Theme.colors.success, borderWidth: 3, borderColor: Theme.colors.background[0] },
  name: { marginBottom: 4 },
  rank: { fontStyle: 'italic' },
  statsGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Theme.spacing.lg },
  statBox: { flex: 0.48, padding: Theme.spacing.lg, alignItems: 'center' },
});
