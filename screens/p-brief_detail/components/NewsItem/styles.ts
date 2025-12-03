

import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 16,
  },
  contentWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  newsId: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#70533B',
    minWidth: 24,
  },
  textContent: {
    flex: 1,
    gap: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2D2D2D',
    lineHeight: 22,
  },
  content: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  credibilityContainer: {
    gap: 4,
  },
  credibilityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  credibilityLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  credibilityValue: {
    fontSize: 12,
    color: '#6B7280',
  },
  progressBarContainer: {
    width: '100%',
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  credibilityText: {
    fontSize: 12,
    color: '#6B7280',
  },
  bottomInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  sourceLink: {
    fontSize: 14,
    color: '#70533B',
    textDecorationLine: 'underline',
  },
  discussButton: {
    backgroundColor: '#EAD2BE',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  discussButtonText: {
    fontSize: 12,
    color: '#6B7280',
  },
});

