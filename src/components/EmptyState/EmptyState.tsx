import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { styles } from './EmptyState.styles';

export const EmptyState: React.FC = () => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🌸</Text>
      <Text style={[styles.title, { color: colors.text }]}>No Entries Yet</Text>
      <Text style={[styles.subtitle, { color: colors.textMuted }]}>
        Start your travel diary{'\n'}by adding your first memory ✨
      </Text>
      <View style={[styles.deco, { borderColor: colors.border }]}>
        <Text style={[styles.decoText, { color: colors.textMuted }]}>
          ~ tap the + button below ~
        </Text>
      </View>
    </View>
  );
};