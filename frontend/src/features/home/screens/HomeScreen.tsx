import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Theme } from '../../../theme/theme';
import { GlassContainer } from '../../../components/shared/GlassContainer';
import { Typography } from '../../../components/shared/Typography';
import { ActionButton } from '../../../components/shared/ActionButton';
import { useStore } from '../../../store/useStore';

export const HomeScreen = ({ navigation }: any) => {
  const { xp, level, dailyQuizComplete } = useStore();

  return (
    <LinearGradient colors={Theme.colors.background as any} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Typography variant="h1" bold>Vocab<Typography color={Theme.colors.primary} variant="h1" bold>Master</Typography></Typography>
          <Typography color="muted" variant="caption">SYLLABUS INTERCEPTOR v3.0</Typography>
        </View>

        <View style={styles.statsRow}>
          <GlassContainer style={styles.statBox}>
            <Typography variant="caption" color="secondary" bold uppercase>Total XP</Typography>
            <Typography variant="h2" bold color={Theme.colors.primary}>{xp}</Typography>
          </GlassContainer>
          <GlassContainer style={styles.statBox}>
            <Typography variant="caption" color="secondary" bold uppercase>Rank</Typography>
            <Typography variant="h2" bold color={Theme.colors.success}>{level === 1 ? 'Novice' : 'Specialist'}</Typography>
          </GlassContainer>
        </View>

        <GlassContainer style={styles.missionCard}>
          <Typography variant="subtitle" bold style={styles.cardTitle}>Daily Mission</Typography>
          <Typography color="secondary" style={styles.missionDesc}>
            Intercept 10 physics terms from HSC Syllabus.
          </Typography>
          <ActionButton 
            title={dailyQuizComplete ? "MISSION COMPLETE" : "COMMENCE TRAINING"} 
            variant={dailyQuizComplete ? "secondary" : "primary"}
            onPress={() => navigation.navigate('Learn')} 
            style={styles.actionButton}
          />
        </GlassContainer>

        <View style={styles.sectionHeader}>
          <Typography variant="subtitle" bold>Recent Sectors</Typography>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {['SSC English', 'HSC Physics', 'HSC Chemistry'].map((sector) => (
            <GlassContainer key={sector} style={styles.sectorCard}>
              <Typography variant="caption" bold color={Theme.colors.primary}>{sector}</Typography>
              <Typography variant="body" color="secondary" style={styles.progress}>85% Analyzed</Typography>
            </GlassContainer>
          ))}
        </ScrollView>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: Theme.spacing.lg },
  header: { marginTop: 40, marginBottom: Theme.spacing.xl },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Theme.spacing.lg },
  statBox: { flex: 0.48, padding: Theme.spacing.md, alignItems: 'center' },
  missionCard: { padding: Theme.spacing.lg, marginBottom: Theme.spacing.xl },
  cardTitle: { marginBottom: 8 },
  missionDesc: { marginBottom: Theme.spacing.lg },
  actionButton: { width: '100%' },
  sectionHeader: { marginBottom: Theme.spacing.md },
  horizontalScroll: { marginHorizontal: -Theme.spacing.lg, paddingHorizontal: Theme.spacing.lg },
  sectorCard: { width: 160, marginRight: Theme.spacing.md, padding: Theme.spacing.md },
  progress: { marginTop: 4, fontSize: 12 },
});
