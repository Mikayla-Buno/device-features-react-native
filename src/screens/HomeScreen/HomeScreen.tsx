import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { TravelEntry, RootStackParamList } from '../../types';
import { getEntries, removeEntry } from '../../services/storage';
import { EntryCard } from '../../components/EntryCard/EntryCard';
import { EmptyState } from '../../components/EmptyState/EmptyState';
import { ThemeToggle } from '../../components/ThemeToggle/ThemeToggle';
import { EntryModal } from '../../components/EntryModal/EntryModal';
import { useTheme } from '../../context/ThemeContext';
import { styles } from './HomeScreen.styles';

type NavProp = StackNavigationProp<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { colors, isDark } = useTheme();
  const [entries, setEntries] = useState<TravelEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEntry, setSelectedEntry] = useState<TravelEntry | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const fabAnim = useRef(new Animated.Value(1)).current;

  useFocusEffect(
    useCallback(() => {
      loadEntries();
    }, [])
  );

  const loadEntries = async () => {
    setLoading(true);
    const data = await getEntries();
    setEntries(data);
    setLoading(false);
  };

  const handleRemove = async (id: string) => {
    const success = await removeEntry(id);
    if (success) {
      setEntries(prev => prev.filter(e => e.id !== id));
      // Also close modal if the removed entry is currently open
      if (selectedEntry?.id === id) {
        setModalVisible(false);
        setSelectedEntry(null);
      }
    }
  };

  const handleCardPress = (entry: TravelEntry) => {
    setSelectedEntry(entry);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    // Delay clearing entry so exit animation plays with data still present
    setTimeout(() => setSelectedEntry(null), 400);
  };

  const handleFabPress = () => {
    Animated.sequence([
      Animated.spring(fabAnim, { toValue: 0.9, useNativeDriver: true }),
      Animated.spring(fabAnim, { toValue: 1, useNativeDriver: true }),
    ]).start(() => navigation.navigate('AddEntry'));
  };

  const renderHeader = () => (
    <View style={styles.listHeader}>
      <Text style={[styles.entryCount, { color: colors.textMuted }]}>
        {entries.length > 0
          ? `${entries.length} memor${entries.length === 1 ? 'y' : 'ies'} captured 🌸`
          : ''}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />

      <View
        style={[
          styles.header,
          {
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <View>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            My Travel Diary
          </Text>
          <Text style={[styles.headerSubtitle, { color: colors.textMuted }]}>
            ✦ memories & wanderings ✦
          </Text>
        </View>
        <ThemeToggle />
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.loadingText, { color: colors.textMuted }]}>
            Opening your diary...
          </Text>
        </View>
      ) : entries.length === 0 ? (
        <EmptyState />
      ) : (
        <FlatList
          data={entries}
          keyExtractor={item => item.id}
          renderItem={({ item, index }) => (
            <EntryCard
              entry={item}
              onRemove={handleRemove}
              onPress={handleCardPress}
              index={index}
            />
          )}
          ListHeaderComponent={renderHeader}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      <Animated.View
        style={[styles.fabWrapper, { transform: [{ scale: fabAnim }] }]}
      >
        <TouchableOpacity
          style={[
            styles.fab,
            {
              backgroundColor: colors.primary,
              shadowColor: colors.primary,
            },
          ]}
          onPress={handleFabPress}
          activeOpacity={0.85}
        >
          <Text style={styles.fabIcon}>+</Text>
        </TouchableOpacity>
        <Text style={[styles.fabLabel, { color: colors.textMuted }]}>
          new memory
        </Text>
      </Animated.View>

      <EntryModal
        entry={selectedEntry}
        visible={modalVisible}
        onClose={handleCloseModal}
      />
    </SafeAreaView>
  );
};