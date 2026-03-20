import React, { useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { TravelEntry } from '../../types';
import { useTheme } from '../../context/ThemeContext';
import { styles, CARD_WIDTH } from './EntryCard.styles';

interface Props {
  entry: TravelEntry;
  onRemove: (id: string) => void;
  onPress: (entry: TravelEntry) => void;
  index: number;
}

export const EntryCard: React.FC<Props> = ({ entry, onRemove, onPress, index }) => {
  const { colors } = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const isEven = index % 2 === 0;

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.97, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();
  };

  const confirmRemove = () => {
    Alert.alert(
      '🌸 Remove Entry',
      'Are you sure you want to remove this travel memory?',
      [
        { text: 'Keep it', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => onRemove(entry.id) },
      ]
    );
  };

  return (
    <Animated.View
      style={[
        styles.cardWrapper,
        {
          transform: [
            { scale: scaleAnim },
            { rotate: isEven ? '-0.5deg' : '0.5deg' },
          ],
        },
      ]}
    >
      {/* Tape */}
      <View
        style={[
          styles.tape,
          {
            backgroundColor: colors.accent + 'AA',
            left: isEven ? 24 : undefined,
            right: !isEven ? 24 : undefined,
          },
        ]}
      />

      <TouchableOpacity
        activeOpacity={0.95}
        onPress={() => onPress(entry)}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              shadowColor: colors.shadow,
              borderColor: colors.border,
            },
          ]}
        >
          {/* Photo */}
          <View style={styles.photoContainer}>
            <Image
              source={{ uri: entry.imageUri }}
              style={styles.photo}
              resizeMode="cover"
            />
            <View style={[styles.photoOverlay, { borderColor: colors.border }]} />
          </View>

          {/* Content */}
          <View style={styles.content}>
            {/* Date strip */}
            <View style={[styles.dateStrip, { backgroundColor: colors.accentSoft }]}>
              <Text style={[styles.dateText, { color: colors.primary }]}>
                {formatDate(entry.createdAt)}
              </Text>
              <Text style={[styles.timeText, { color: colors.textMuted }]}>
                {formatTime(entry.createdAt)}
              </Text>
            </View>

            {/* Address */}
            <View style={styles.addressRow}>
              <Text style={styles.pinEmoji}>📍</Text>
              <Text
                style={[styles.address, { color: colors.text }]}
                numberOfLines={2}
              >
                {entry.address}
              </Text>
            </View>

            {/* Note preview */}
            {entry.note ? (
              <View
                style={[
                  styles.noteBox,
                  {
                    backgroundColor: colors.surfaceAlt,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text
                  style={[styles.noteText, { color: colors.textSecondary }]}
                  numberOfLines={2}
                >
                  {entry.note}
                </Text>
              </View>
            ) : null}

            <Text style={[styles.tapHint, { color: colors.textMuted }]}>
              tap to open diary page ✦
            </Text>

            <Text style={[styles.dashes, { color: colors.border }]}>
              - - - - - - - - - - - - - -
            </Text>

            {/* Remove Button */}
            <TouchableOpacity
              style={[
                styles.removeBtn,
                {
                  borderColor: colors.danger + '60',
                  backgroundColor: colors.danger + '15',
                },
              ]}
              onPress={confirmRemove}
              activeOpacity={0.75}
            >
              <Text style={[styles.removeBtnText, { color: colors.danger }]}>
                ✕ Remove Memory
              </Text>
            </TouchableOpacity>
          </View>

          {/* Corner flower */}
          <Text style={styles.cornerFlower}>{isEven ? '🌸' : '🌼'}</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};