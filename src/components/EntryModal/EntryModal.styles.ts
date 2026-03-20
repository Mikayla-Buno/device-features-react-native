import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(42, 31, 36, 0.75)',
    justifyContent: 'flex-end',
  },
  dismissArea: {
    flex: 1,
  },
  sheet: {
    height: height * 0.91,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: 'hidden',
    borderTopWidth: 2,
  },
  scrollContent: {
    paddingBottom: 60,
  },
  // Drag handle
  handleRow: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 4,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    opacity: 0.4,
  },
  // Close row
  closeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  pageLabel: {
    fontSize: 11,
    letterSpacing: 2,
    fontStyle: 'italic',
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  closeBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  // Photo
  photoWrapper: {
    marginHorizontal: 20,
    borderRadius: 18,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 8,
  },
  photo: {
    width: '100%',
    height: width * 0.75,
  },
  photoBorder: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    bottom: 10,
    borderWidth: 1.5,
    borderRadius: 10,
  },
  photoCornerTL: {
    position: 'absolute',
    top: 8,
    left: 10,
    fontSize: 20,
  },
  photoCornerTR: {
    position: 'absolute',
    top: 8,
    right: 10,
    fontSize: 16,
    opacity: 0.7,
  },
  photoCornerBL: {
    position: 'absolute',
    bottom: 8,
    left: 10,
    fontSize: 16,
    opacity: 0.7,
  },
  photoCornerBR: {
    position: 'absolute',
    bottom: 8,
    right: 10,
    fontSize: 20,
  },
  // Tape decorations on photo
  tapeTL: {
    position: 'absolute',
    top: -6,
    left: 30,
    width: 44,
    height: 16,
    borderRadius: 3,
    opacity: 0.75,
    transform: [{ rotate: '-8deg' }],
  },
  tapeTR: {
    position: 'absolute',
    top: -6,
    right: 30,
    width: 44,
    height: 16,
    borderRadius: 3,
    opacity: 0.75,
    transform: [{ rotate: '8deg' }],
  },
  // Title block
  titleBlock: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  entryTitle: {
    fontSize: 24,
    fontFamily: 'serif',
    fontWeight: '700',
    letterSpacing: 0.3,
    flex: 1,
  },
  titleEmoji: {
    fontSize: 22,
    marginLeft: 8,
  },
  // Divider
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 24,
    marginVertical: 14,
    gap: 8,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerDot: {
    fontSize: 12,
    letterSpacing: 4,
  },
  // Info cards
  infoCard: {
    marginHorizontal: 20,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
  },
  infoCardLabel: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  infoCardRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  infoEmoji: {
    fontSize: 15,
    marginTop: 1,
  },
  infoText: {
    fontSize: 14,
    fontFamily: 'serif',
    lineHeight: 22,
    flex: 1,
  },
  // Note card
  noteCard: {
    marginHorizontal: 20,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  noteCardLabel: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  noteText: {
    fontSize: 15,
    fontFamily: 'serif',
    lineHeight: 26,
    fontStyle: 'italic',
  },
  noteQuoteLeft: {
    fontSize: 40,
    fontFamily: 'serif',
    lineHeight: 40,
    marginBottom: -10,
    opacity: 0.3,
  },
  noteQuoteRight: {
    fontSize: 40,
    fontFamily: 'serif',
    lineHeight: 20,
    marginTop: -8,
    opacity: 0.3,
    textAlign: 'right',
  },
  // Stickers
  stickerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginVertical: 16,
    marginHorizontal: 24,
  },
  stickerBubble: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  stickerText: {
    fontSize: 22,
  },
  // Bottom
  bottomDeco: {
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 6,
    marginTop: 4,
  },
  bottomDecoLine: {
    fontSize: 10,
    letterSpacing: 3,
  },
  bottomDecoText: {
    fontSize: 11,
    fontStyle: 'italic',
    letterSpacing: 1,
  },
});