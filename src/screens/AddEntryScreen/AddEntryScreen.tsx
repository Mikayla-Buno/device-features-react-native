import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, TravelEntry } from '../../types';
import { saveEntry } from '../../services/storage';
import { sendEntrySavedNotification } from '../../services/notifications';
import { useTheme } from '../../context/ThemeContext';
import { ThemeToggle } from '../../components/ThemeToggle/ThemeToggle';
import { styles } from './AddEntryScreen.styles';

type NavProp = StackNavigationProp<RootStackParamList, 'AddEntry'>;

// Source tells us how image was picked
type ImageSource = 'camera' | 'gallery' | null;

export const AddEntryScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { colors, isDark } = useTheme();

  const [imageUri, setImageUri] = useState<string | null>(null);
  const [imageSource, setImageSource] = useState<ImageSource>(null);
  const [address, setAddress] = useState('');
  const [manualAddress, setManualAddress] = useState('');
  const [note, setNote] = useState('');
  const [latitude, setLatitude] = useState<number>(0);
  const [longitude, setLongitude] = useState<number>(0);
  const [photoDate, setPhotoDate] = useState<string>('');
  const [fetchingLocation, setFetchingLocation] = useState(false);
  const [saving, setSaving] = useState(false);

  const isMounted = useRef(false);

  useFocusEffect(
    useCallback(() => {
      resetForm();
      isMounted.current = true;
      return () => {
        isMounted.current = false;
      };
    }, [])
  );

  const resetForm = () => {
    setImageUri(null);
    setImageSource(null);
    setAddress('');
    setManualAddress('');
    setNote('');
    setLatitude(0);
    setLongitude(0);
    setPhotoDate('');
    setFetchingLocation(false);
    setSaving(false);
  };

  const handleGoBack = () => {
    if (imageUri || note.trim()) {
      Alert.alert(
        '🌸 Discard Entry?',
        'You have unsaved changes. Going back will clear this entry.',
        [
          { text: 'Stay Here', style: 'cancel' },
          {
            text: 'Discard',
            style: 'destructive',
            onPress: () => {
              resetForm();
              navigation.goBack();
            },
          },
        ]
      );
    } else {
      resetForm();
      navigation.goBack();
    }
  };

  const reverseGeocode = async (lat: number, lng: number): Promise<string> => {
    try {
      const results = await Location.reverseGeocodeAsync(
        { latitude: lat, longitude: lng },
        { useGoogleMaps: false }
      );
      if (results && results.length > 0) {
        const r = results[0];
        const parts = [
          r.name,
          r.street,
          r.district,
          r.city,
          r.region,
          r.country,
        ].filter(
          (p): p is string =>
            typeof p === 'string' && p.trim().length > 0
        );
        return parts.length > 0 ? parts.join(', ') : 'Unknown location';
      }
      return 'Unknown location';
    } catch (err) {
      console.warn('Reverse geocode error:', err);
      return 'Unknown location';
    }
  };

  const fetchCurrentLocation = async (): Promise<{
    lat: number;
    lng: number;
    addr: string;
  } | null> => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Location Permission Required',
          'Please enable location access in your device settings.',
          [{ text: 'OK' }]
        );
        return null;
      }
      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      const lat = loc.coords.latitude;
      const lng = loc.coords.longitude;
      const addr = await reverseGeocode(lat, lng);
      return { lat, lng, addr };
    } catch (err) {
      console.warn('Current location error:', err);
      return null;
    }
  };

  const handleTakePhoto = async () => {
    try {
      const camPerm = await ImagePicker.requestCameraPermissionsAsync();
      if (camPerm.status !== 'granted') {
        Alert.alert('Permission Denied', 'Camera permission is required.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'] as any,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.85,
      });

      if (result.canceled || result.assets.length === 0) return;

      const uri = result.assets[0].uri;
      setImageUri(uri);
      setImageSource('camera');
      setAddress('');
      setManualAddress('');
      setLatitude(0);
      setLongitude(0);
      setPhotoDate(new Date().toISOString());
      setFetchingLocation(true);

      // Camera always uses current location
      const locationData = await fetchCurrentLocation();
      if (!isMounted.current) return;

      if (locationData) {
        setLatitude(locationData.lat);
        setLongitude(locationData.lng);
        setAddress(locationData.addr);
      } else {
        setAddress('');
        Alert.alert(
          '📍 Location Unavailable',
          'Could not get your location. You can type it manually below.'
        );
      }
    } catch (err) {
      console.warn('Camera error:', err);
      Alert.alert('Error', 'Could not open camera. Please try again.');
    } finally {
      if (isMounted.current) setFetchingLocation(false);
    }
  };

  const handlePickFromGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'] as any,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.85,
      });

      if (result.canceled || result.assets.length === 0) return;

      const uri = result.assets[0].uri;
      setImageUri(uri);
      setImageSource('gallery');

      // Clear everything — user must fill in manually for gallery
      setAddress('');
      setManualAddress('');
      setLatitude(0);
      setLongitude(0);
      setPhotoDate('');

      // Prompt user to fill in the details
      Alert.alert(
        '📖 Gallery Photo Selected',
        "Since this photo is from your gallery, please fill in:\n\n• When was it taken? (date field below)\n• Where was it taken? (location field below)\n\nThis makes your diary entry accurate to the moment!",
        [{ text: 'Got it 🌸' }]
      );
    } catch (err) {
      console.warn('Gallery error:', err);
      Alert.alert('Error', 'Could not open gallery. Please try again.');
    }
  };

  const handleRefreshLocation = async () => {
    if (!imageUri) {
      Alert.alert('No Photo', 'Please take or select a photo first.');
      return;
    }
    setFetchingLocation(true);
    setAddress('');

    const locationData = await fetchCurrentLocation();
    if (!isMounted.current) return;

    if (locationData) {
      setLatitude(locationData.lat);
      setLongitude(locationData.lng);
      setAddress(locationData.addr);
    } else {
      setAddress('');
      Alert.alert(
        'Location Error',
        'Could not get your location. Please type it manually.'
      );
    }
    setFetchingLocation(false);
  };

  const handleSave = async () => {
    if (!imageUri) {
      Alert.alert('📷 No Photo', 'Please take or select a photo before saving.');
      return;
    }

    if (fetchingLocation) {
      Alert.alert('⏳ Please Wait', 'Still fetching location. Please wait.');
      return;
    }

    // For gallery: use manual address input
    const finalAddress =
      imageSource === 'gallery'
        ? manualAddress.trim()
        : address.trim();

    if (!finalAddress) {
      Alert.alert(
        '📍 No Address',
        imageSource === 'gallery'
          ? 'Please type where this photo was taken.'
          : 'Could not get address. Please tap Refresh Location or type it manually.'
      );
      return;
    }

    // For gallery: use manual date or current
    const finalDate =
      imageSource === 'gallery' && photoDate
        ? photoDate
        : imageSource === 'gallery'
        ? new Date().toISOString()
        : photoDate || new Date().toISOString();

    setSaving(true);
    try {
      const newEntry: TravelEntry = {
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        imageUri,
        address: finalAddress,
        note: note.trim(),
        latitude,
        longitude,
        createdAt: finalDate,
      };

      const success = await saveEntry(newEntry);
      if (success) {
        await sendEntrySavedNotification(finalAddress);
        resetForm();
        navigation.goBack();
      } else {
        Alert.alert('Save Failed', 'Could not save your entry. Please try again.');
      }
    } catch (err) {
      console.warn('Save error:', err);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      if (isMounted.current) setSaving(false);
    }
  };

  const isGallery = imageSource === 'gallery';

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View
          style={[
            styles.header,
            {
              borderBottomColor: colors.border,
              backgroundColor: colors.background,
            },
          ]}
        >
          <TouchableOpacity onPress={handleGoBack} style={styles.backBtn}>
            <Text style={[styles.backBtnText, { color: colors.primary }]}>
              ← Back
            </Text>
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              New Memory
            </Text>
            <Text style={[styles.headerSub, { color: colors.textMuted }]}>
              ✦ add to diary ✦
            </Text>
          </View>
          <ThemeToggle />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.decoRow}>
            <Text style={[styles.decoLine, { color: colors.border }]}>
              ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦
            </Text>
          </View>

          {/* Photo Card */}
          <View
            style={[
              styles.photoCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                shadowColor: colors.shadow,
              },
            ]}
          >
            <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
              📷 Photo
            </Text>

            {imageUri ? (
              <View style={styles.photoPreviewContainer}>
                <Image
                  source={{ uri: imageUri }}
                  style={styles.photoPreview}
                  resizeMode="cover"
                />
                <View
                  style={[
                    styles.photoInnerBorder,
                    { borderColor: colors.border },
                  ]}
                />
                {/* Source badge */}
                <View
                  style={[
                    styles.sourceBadge,
                    { backgroundColor: colors.primary + 'DD' },
                  ]}
                >
                  <Text style={styles.sourceBadgeText}>
                    {isGallery ? '🖼 From Gallery' : '📷 Just Taken'}
                  </Text>
                </View>
              </View>
            ) : (
              <View
                style={[
                  styles.photoPlaceholder,
                  {
                    borderColor: colors.border,
                    backgroundColor: colors.surfaceAlt,
                  },
                ]}
              >
                <Text style={styles.photoPlaceholderEmoji}>🌿</Text>
                <Text
                  style={[
                    styles.photoPlaceholderText,
                    { color: colors.textMuted },
                  ]}
                >
                  No photo yet
                </Text>
              </View>
            )}

            <View style={styles.photoButtonRow}>
              <TouchableOpacity
                style={[
                  styles.photoBtn,
                  {
                    backgroundColor: fetchingLocation
                      ? colors.primaryLight
                      : colors.primary,
                  },
                ]}
                onPress={handleTakePhoto}
                activeOpacity={0.8}
                disabled={fetchingLocation}
              >
                <Text style={styles.photoBtnText}>📷 Camera</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.photoBtn,
                  {
                    backgroundColor: fetchingLocation
                      ? colors.primaryLight
                      : colors.accent,
                  },
                ]}
                onPress={handlePickFromGallery}
                activeOpacity={0.8}
                disabled={fetchingLocation}
              >
                <Text style={styles.photoBtnText}>🖼 Gallery</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Location Card — camera: auto | gallery: manual */}
          <View
            style={[
              styles.locationCard,
              {
                backgroundColor: colors.card,
                borderColor: isGallery ? colors.accent : colors.border,
                shadowColor: colors.shadow,
              },
            ]}
          >
            <View style={styles.locationHeaderRow}>
              <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
                📍 Location
              </Text>
              {isGallery && (
                <View
                  style={[
                    styles.manualBadge,
                    { backgroundColor: colors.accentSoft, borderColor: colors.accent },
                  ]}
                >
                  <Text style={[styles.manualBadgeText, { color: colors.primary }]}>
                    ✏️ Enter manually
                  </Text>
                </View>
              )}
            </View>

            {/* Camera: auto-detected address */}
            {!isGallery && (
              fetchingLocation ? (
                <View style={styles.locationLoading}>
                  <ActivityIndicator size="small" color={colors.primary} />
                  <Text
                    style={[
                      styles.locationLoadingText,
                      { color: colors.textMuted },
                    ]}
                  >
                    Retrieving your location...
                  </Text>
                </View>
              ) : (
                <>
                  <TextInput
                    style={[
                      styles.addressInput,
                      {
                        backgroundColor: colors.surfaceAlt,
                        borderColor: address.trim()
                          ? colors.primary
                          : colors.border,
                        color: colors.text,
                      },
                    ]}
                    value={address}
                    onChangeText={setAddress}
                    placeholder={
                      imageUri
                        ? 'Tap Refresh if address is empty...'
                        : 'Take a photo first...'
                    }
                    placeholderTextColor={colors.textMuted}
                    multiline
                    maxLength={200}
                    editable={!fetchingLocation}
                  />
                  <TouchableOpacity
                    style={[
                      styles.locationRefreshBtn,
                      { borderColor: colors.primaryLight },
                    ]}
                    onPress={handleRefreshLocation}
                    disabled={fetchingLocation}
                  >
                    <Text
                      style={[
                        styles.locationRefreshText,
                        { color: colors.primary },
                      ]}
                    >
                      ↺ Refresh Location
                    </Text>
                  </TouchableOpacity>
                </>
              )
            )}

            {/* Gallery: manual address input */}
            {isGallery && (
              <>
                <Text
                  style={[styles.manualHint, { color: colors.textMuted }]}
                >
                  Where was this photo taken?
                </Text>
                <TextInput
                  style={[
                    styles.addressInput,
                    {
                      backgroundColor: colors.surfaceAlt,
                      borderColor: manualAddress.trim()
                        ? colors.primary
                        : colors.accent,
                      color: colors.text,
                    },
                  ]}
                  value={manualAddress}
                  onChangeText={setManualAddress}
                  placeholder="e.g. Eiffel Tower, Paris, France"
                  placeholderTextColor={colors.textMuted}
                  multiline
                  maxLength={200}
                />
              </>
            )}
          </View>

          {/* Date Card — only shown for gallery */}
          {isGallery && (
            <View
              style={[
                styles.locationCard,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.accent,
                  shadowColor: colors.shadow,
                },
              ]}
            >
              <View style={styles.locationHeaderRow}>
                <Text
                  style={[styles.sectionLabel, { color: colors.textSecondary }]}
                >
                  🗓 Date Taken
                </Text>
                <View
                  style={[
                    styles.manualBadge,
                    {
                      backgroundColor: colors.accentSoft,
                      borderColor: colors.accent,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.manualBadgeText,
                      { color: colors.primary },
                    ]}
                  >
                    ✏️ Enter manually
                  </Text>
                </View>
              </View>
              <Text style={[styles.manualHint, { color: colors.textMuted }]}>
                When was this photo taken? (e.g. 2024-06-15 or June 15, 2024)
              </Text>
              <TextInput
                style={[
                  styles.addressInput,
                  {
                    backgroundColor: colors.surfaceAlt,
                    borderColor: photoDate.trim()
                      ? colors.primary
                      : colors.accent,
                    color: colors.text,
                  },
                ]}
                value={photoDate}
                onChangeText={text => {
                  setPhotoDate(text);
                }}
                placeholder="e.g. 2024-06-15"
                placeholderTextColor={colors.textMuted}
                maxLength={30}
              />
            </View>
          )}

          {/* Note Card */}
          <View
            style={[
              styles.noteCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                shadowColor: colors.shadow,
              },
            ]}
          >
            <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
              ✍️ Journal Note
            </Text>
            <TextInput
              style={[
                styles.noteInput,
                {
                  backgroundColor: colors.surfaceAlt,
                  borderColor: colors.border,
                  color: colors.text,
                },
              ]}
              value={note}
              onChangeText={t => {
                if (t.length <= 300) setNote(t);
              }}
              placeholder="Write about this moment... (optional)"
              placeholderTextColor={colors.textMuted}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
            <Text style={[styles.charCount, { color: colors.textMuted }]}>
              {note.length}/300
            </Text>
          </View>

          <View style={styles.decoRow}>
            <Text style={[styles.decoLine, { color: colors.border }]}>
              ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~
            </Text>
          </View>

          {/* Save Button */}
          <TouchableOpacity
            style={[
              styles.saveBtn,
              {
                backgroundColor:
                  saving || fetchingLocation
                    ? colors.primaryLight
                    : colors.primary,
                shadowColor: colors.primary,
                opacity: saving || fetchingLocation ? 0.7 : 1,
              },
            ]}
            onPress={handleSave}
            disabled={saving || fetchingLocation}
            activeOpacity={0.8}
          >
            {saving ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.saveBtnText}>Save to Diary 🌸</Text>
            )}
          </TouchableOpacity>

          <Text style={[styles.saveCaution, { color: colors.textMuted }]}>
            Going back without saving will discard this entry.
          </Text>

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};