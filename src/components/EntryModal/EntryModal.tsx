import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  ScrollView,
  Animated,
  Dimensions,
} from 'react-native';
import { TravelEntry } from '../../types';
import { useTheme } from '../../context/ThemeContext';
import { styles } from './EntryModal.styles';

interface Props {
  entry: TravelEntry | null;
  visible: boolean;
  onClose: () => void;
}

const { height } = Dimensions.get('window');

const STICKER_SETS = ['🌸', '✈️', '🌿', '📷', '🗺️', '⭐', '🌙', '🌼', '🎀', '🍃'];

export const EntryModal: React.FC<Props> = ({ entry, visible, onClose }) => {
  const { colors } = useTheme();
  const slideAnim = useRef(new Animated.Value(height)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 60,
          friction: 12,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 60,
          friction: 12,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: height,
          duration: 220,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, fadeAnim, slideAnim, scaleAnim]);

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
    return d.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStickers = (id: string) => {
    const picks: string[] = [];
    for (let i = 0; i < 4; i++) {
      const code = id.charCodeAt(i % id.length);
      picks.push(STICKER_SETS[code % STICKER_SETS.length]);
    }
    return picks;
  };

  // Render nothing but keep Modal mounted so animation works
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent={true}
    >
      <Animated.View
        style={[
          styles.modalContainer,
          { opacity: fadeAnim },
        ]}
      >
        {/* Tap outside to close */}
        <TouchableOpacity
          style={styles.dismissArea}
          activeOpacity={1}
          onPress={onClose}
        />

        {/* Sheet */}
        <Animated.View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* Drag handle */}
          <View style={styles.handleRow}>
            <View style={[styles.handle, { backgroundColor: colors.textMuted }]} />
          </View>

          {/* Close row */}
          <View style={styles.closeRow}>
            <Text style={[styles.pageLabel, { color: colors.textMuted }]}>
              ✦ diary entry ✦
            </Text>
            <TouchableOpacity
              style={[
                styles.closeBtn,
                {
                  backgroundColor: colors.accentSoft,
                  borderColor: colors.border,
                },
              ]}
              onPress={onClose}
              activeOpacity={0.75}
            >
              <Text style={[styles.closeBtnText, { color: colors.textSecondary }]}>
                ✕
              </Text>
            </TouchableOpacity>
          </View>

          {entry && (
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              bounces={true}
            >
              {/* Tape + Photo */}
              <View style={{ position: 'relative', marginBottom: 4 }}>
                <View
                  style={[
                    styles.tapeTL,
                    { backgroundColor: colors.accent },
                  ]}
                />
                <View
                  style={[
                    styles.tapeTR,
                    { backgroundColor: colors.primaryLight },
                  ]}
                />
                <View
                  style={[
                    styles.photoWrapper,
                    { shadowColor: colors.shadow },
                  ]}
                >
                  <Image
                    source={{ uri: entry.imageUri }}
                    style={styles.photo}
                    resizeMode="cover"
                  />
                  <View
                    style={[
                      styles.photoBorder,
                      { borderColor: 'rgba(255,255,255,0.35)' },
                    ]}
                  />
                  <Text style={styles.photoCornerTL}>🌸</Text>
                  <Text style={styles.photoCornerTR}>✦</Text>
                  <Text style={styles.photoCornerBL}>✦</Text>
                  <Text style={styles.photoCornerBR}>🌼</Text>
                </View>
              </View>

              {/* Title */}
              <View style={styles.titleBlock}>
                <View style={styles.titleRow}>
                  <Text style={[styles.entryTitle, { color: colors.text }]}>
                    A Memory
                  </Text>
                  <Text style={styles.titleEmoji}>📖</Text>
                </View>
              </View>

              {/* Divider */}
              <View style={styles.divider}>
                <View
                  style={[
                    styles.dividerLine,
                    { backgroundColor: colors.border },
                  ]}
                />
                <Text style={[styles.dividerDot, { color: colors.textMuted }]}>
                  ✦ ✦ ✦
                </Text>
                <View
                  style={[
                    styles.dividerLine,
                    { backgroundColor: colors.border },
                  ]}
                />
              </View>

              {/* Date card */}
              <View
                style={[
                  styles.infoCard,
                  {
                    backgroundColor: colors.accentSoft,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text style={[styles.infoCardLabel, { color: colors.primary }]}>
                  Date & Time
                </Text>
                <View style={styles.infoCardRow}>
                  <Text style={styles.infoEmoji}>🗓</Text>
                  <Text style={[styles.infoText, { color: colors.text }]}>
                    {formatDate(entry.createdAt)}
                  </Text>
                </View>
                <View style={[styles.infoCardRow, { marginTop: 4 }]}>
                  <Text style={styles.infoEmoji}>🕐</Text>
                  <Text
                    style={[
                      styles.infoText,
                      { color: colors.textSecondary, fontStyle: 'italic' },
                    ]}
                  >
                    {formatTime(entry.createdAt)}
                  </Text>
                </View>
              </View>

              {/* Address card */}
              <View
                style={[
                  styles.infoCard,
                  {
                    backgroundColor: colors.surfaceAlt,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text style={[styles.infoCardLabel, { color: colors.primary }]}>
                  Location
                </Text>
                <View style={styles.infoCardRow}>
                  <Text style={styles.infoEmoji}>📍</Text>
                  <Text style={[styles.infoText, { color: colors.text }]}>
                    {entry.address}
                  </Text>
                </View>
              </View>

              {/* Note card */}
              {entry.note ? (
                <View
                  style={[
                    styles.noteCard,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.accent,
                    },
                  ]}
                >
                  <Text
                    style={[styles.noteCardLabel, { color: colors.primary }]}
                  >
                    Journal Entry
                  </Text>
                  <Text
                    style={[
                      styles.noteQuoteLeft,
                      { color: colors.accent },
                    ]}
                  >
                    "
                  </Text>
                  <Text
                    style={[styles.noteText, { color: colors.textSecondary }]}
                  >
                    {entry.note}
                  </Text>
                  <Text
                    style={[
                      styles.noteQuoteRight,
                      { color: colors.accent },
                    ]}
                  >
                    "
                  </Text>
                </View>
              ) : null}

              {/* Sticker bubbles */}
              <View style={styles.stickerRow}>
                {getStickers(entry.id).map((s, i) => (
                  <View
                    key={i}
                    style={[
                      styles.stickerBubble,
                      {
                        backgroundColor: colors.accentSoft,
                        borderColor: colors.border,
                      },
                    ]}
                  >
                    <Text style={styles.stickerText}>{s}</Text>
                  </View>
                ))}
              </View>

              {/* Bottom decoration */}
              <View style={styles.bottomDeco}>
                <Text
                  style={[styles.bottomDecoLine, { color: colors.border }]}
                >
                  ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦
                </Text>
                <Text
                  style={[
                    styles.bottomDecoText,
                    { color: colors.textMuted },
                  ]}
                >
                  ~ a page from my travel diary ~
                </Text>
                <Text
                  style={[styles.bottomDecoLine, { color: colors.border }]}
                >
                  ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦
                </Text>
              </View>
            </ScrollView>
          )}
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};