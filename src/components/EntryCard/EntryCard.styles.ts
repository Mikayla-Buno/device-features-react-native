import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
export const CARD_WIDTH = width - 32;

export const styles = StyleSheet.create({
  cardWrapper: {
    marginHorizontal: 16,
    marginVertical: 10,
  },
  tape: {
    position: 'absolute',
    top: -8,
    width: 48,
    height: 16,
    borderRadius: 3,
    zIndex: 10,
    opacity: 0.85,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 6,
  },
  photoContainer: {
    position: 'relative',
  },
  photo: {
    width: CARD_WIDTH - 2,
    height: 220,
  },
  photoOverlay: {
    position: 'absolute',
    top: 8,
    left: 8,
    right: 8,
    bottom: 8,
    borderWidth: 1.5,
    borderRadius: 4,
  },
  content: {
    padding: 16,
    gap: 10,
  },
  dateStrip: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.2,
    fontFamily: 'serif',
    flex: 1,
  },
  timeText: {
    fontSize: 11,
    fontStyle: 'italic',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 4,
  },
  pinEmoji: {
    fontSize: 14,
    marginTop: 1,
  },
  address: {
    fontSize: 13,
    lineHeight: 20,
    fontFamily: 'serif',
    flex: 1,
    fontWeight: '500',
  },
  noteBox: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    borderStyle: 'dashed',
  },
  noteText: {
    fontSize: 12,
    lineHeight: 18,
    fontStyle: 'italic',
  },
  dashes: {
    fontSize: 10,
    letterSpacing: 1,
    textAlign: 'center',
  },
   tapHint: {
    fontSize: 10,
    fontStyle: 'italic',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  removeBtn: {
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: 'center',
  },
  removeBtnText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  cornerFlower: {
    position: 'absolute',
    bottom: 12,
    right: 14,
    fontSize: 16,
    opacity: 0.6,
  },
});