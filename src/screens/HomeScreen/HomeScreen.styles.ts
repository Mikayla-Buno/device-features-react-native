import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'serif',
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    fontSize: 11,
    letterSpacing: 1,
    marginTop: 2,
  },
  listContent: {
    paddingBottom: 120,
    paddingTop: 8,
  },
  listHeader: {
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  entryCount: {
    fontSize: 12,
    fontStyle: 'italic',
    letterSpacing: 0.3,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: 13,
    fontStyle: 'italic',
  },
  fabWrapper: {
    position: 'absolute',
    bottom: 32,
    right: 24,
    alignItems: 'center',
    gap: 4,
  },
  fab: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  fabIcon: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '300',
    lineHeight: 32,
  },
  fabLabel: {
    fontSize: 10,
    letterSpacing: 0.5,
    fontStyle: 'italic',
  },
});