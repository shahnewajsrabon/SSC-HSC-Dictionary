import React from 'react';
import { StyleSheet, View, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Theme } from '../../../theme/theme';
import { GlassContainer } from '../../../components/shared/GlassContainer';
import { Typography } from '../../../components/shared/Typography';
import { ActionButton } from '../../../components/shared/ActionButton';

export const LevelScreen = ({ navigation }: any) => {
  return (
    <LinearGradient colors={Theme.colors.background as any} style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Typography variant="h1" bold>Select <Typography color={Theme.colors.primary} variant="h1" bold>Target</Typography></Typography>
          <Typography color="secondary">Choose your educational sector</Typography>
        </View>

        <View style={styles.cardContainer}>
          <ActionButton 
            title="SSC - SECONDARY" 
            onPress={() => navigation.navigate('Subjects', { category: 'SSC' })} 
            style={styles.card}
          />
          <ActionButton 
            title="HSC - HIGHER SECONDARY" 
            onPress={() => navigation.navigate('Subjects', { category: 'HSC' })} 
            style={styles.card}
          />
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: Theme.spacing.lg },
  header: { marginTop: 40, marginBottom: Theme.spacing.xl },
  cardContainer: { gap: Theme.spacing.lg },
  card: { height: 100, justifyContent: 'center' },
});
