

import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  userMessageContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
    gap: 12,
  },
  userMessageBubble: {
    backgroundColor: '#70533B',
    borderRadius: 16,
    borderTopRightRadius: 6,
    padding: 16,
    maxWidth: '75%',
  },
  userMessageText: {
    fontSize: 14,
    color: '#FFFFFF',
    lineHeight: 20,
  },
  userMessageTimestamp: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'right',
    marginTop: 8,
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#9CA3AF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiMessageContainer: {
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
  aiMessageContent: {
    flex: 1,
  },
  aiMessageBubble: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    borderTopLeftRadius: 6,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(229, 231, 235, 0.5)',
  },
  aiMessageText: {
    fontSize: 14,
    color: '#2D2D2D',
    lineHeight: 20,
  },
  aiMessageFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  credibilityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  credibilityBar: {
    width: 48,
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    overflow: 'hidden',
  },
  credibilityFill: {
    height: '100%',
    backgroundColor: '#10B981',
  },
  credibilityText: {
    fontSize: 12,
    color: '#6B7280',
  },
  aiMessageTimestamp: {
    fontSize: 12,
    color: '#6B7280',
  },
});

