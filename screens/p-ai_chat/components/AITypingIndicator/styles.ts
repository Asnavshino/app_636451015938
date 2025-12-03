

import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  aiAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#70533B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  typingBubble: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    borderTopLeftRadius: 6,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(229, 231, 235, 0.5)',
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#6B7280',
  },
  typingText: {
    fontSize: 14,
    color: '#6B7280',
  },
  noteTipContainer: {
    backgroundColor: 'rgba(234, 210, 190, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(234, 210, 190, 0.3)',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
  },
  noteTipText: {
    fontSize: 14,
    color: '#70533B',
    flex: 1,
  },
});

