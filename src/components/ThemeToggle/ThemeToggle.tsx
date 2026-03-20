import React, { useRef } from 'react';
import { TouchableOpacity, Animated, Text } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { styles } from './ThemeToggle.styles';

export const ThemeToggle: React.FC = () => {
  const { isDark, toggleTheme, colors } = useTheme();
  const animValue = useRef(new Animated.Value(isDark ? 1 : 0)).current;

  const handleToggle = () => {
    Animated.timing(animValue, {
      toValue: isDark ? 0 : 1,
      duration: 300,
      useNativeDriver: false,
    }).start();
    toggleTheme();
  };

  const translateX = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 22],
  });

  const trackColor = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.accentSoft, colors.primary],
  });

  return (
    <TouchableOpacity onPress={handleToggle} activeOpacity={0.8} style={styles.wrapper}>
      <Text style={[styles.icon, { color: colors.textSecondary }]}>
        {isDark ? '🌙' : '☀️'}
      </Text>
      <Animated.View style={[styles.track, { backgroundColor: trackColor }]}>
        <Animated.View
          style={[
            styles.thumb,
            {
              backgroundColor: isDark ? colors.text : '#fff',
              transform: [{ translateX }],
            },
          ]}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};