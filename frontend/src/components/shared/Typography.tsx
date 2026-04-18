import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { Theme } from '../../theme/theme';

interface TypographyProps extends TextProps {
  variant?: keyof typeof Theme.typography;
  color?: keyof typeof Theme.colors.text | string;
  align?: 'left' | 'center' | 'right';
  bold?: boolean;
  italic?: boolean;
  uppercase?: boolean;
}

export const Typography = ({ 
  variant = 'body', 
  color = 'primary', 
  align = 'left',
  bold = false,
  italic = false,
  uppercase = false,
  style, 
  children, 
  ...props 
}: TypographyProps) => {
  const textColor = (Theme.colors.text as any)[color] || color;
  const variantStyle = Theme.typography[variant];

  const content = typeof children === 'string' && uppercase ? children.toUpperCase() : children;

  return (
    <Text 
      style={[
        styles.base, 
        variantStyle, 
        { color: textColor, textAlign: align },
        bold && { fontWeight: '900' },
        italic && { fontStyle: 'italic' },
        style
      ]} 
      {...props}
    >
      {content}
    </Text>
  );
};

const styles = StyleSheet.create({
  base: {
    fontFamily: 'System', // Standard for stability, can upgrade to Google Fonts later
  }
});
