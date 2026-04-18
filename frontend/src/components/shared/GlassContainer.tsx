import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Theme } from '../../theme/theme';

interface GlassContainerProps extends ViewProps {
  intensity?: 'low' | 'medium' | 'high';
  children: React.ReactNode;
}

export const GlassContainer = ({ intensity = 'medium', children, style, ...props }: GlassContainerProps) => {
  const opacities = {
    low: 0.05,
    medium: 0.1,
    high: 0.15,
  };

  return (
    <View style={[styles.outer, style]} {...props}>
      <LinearGradient
        colors={['rgba(255,255,255, 0.15)', 'rgba(255,255,255, 0.03)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={[styles.inner, { backgroundColor: `rgba(255,255,255, ${opacities[intensity]})` }]}>
          {children}
        </View>
      </LinearGradient>
      <View style={styles.borderHighlight} />
    </View>
  );
};

const styles = StyleSheet.create({
  outer: {
    borderRadius: Theme.borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  gradient: {
    padding: 1, // Border width
  },
  inner: {
    borderRadius: Theme.borderRadius.lg - 1,
    padding: Theme.spacing.md,
  },
  borderHighlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
  }
});
