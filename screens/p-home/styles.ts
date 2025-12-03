

import { StyleSheet, Platform } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4EFEB',
  },
  header: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingHorizontal: 24,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoContainer: {
    width: 32,
    height: 32,
    backgroundColor: '#70533B',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  appTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2D2D2D',
  },
  searchButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 24,
    paddingBottom: 96,
  },
  quickFunctions: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  functionCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(229, 231, 235, 0.5)',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  functionCardLoading: {
    opacity: 0.7,
  },
  functionIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#70533B',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  aiIconContainer: {
    backgroundColor: '#EAD2BE',
  },
  functionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D2D2D',
    marginBottom: 4,
  },
  functionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  newsCategories: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D2D2D',
    marginBottom: 16,
  },
  categoriesScrollContent: {
    paddingRight: 24,
    gap: 12,
  },
  categoryTag: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
  },
  categoryTagActive: {
    backgroundColor: '#70533B',
    borderColor: '#70533B',
  },
  categoryTagText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2D2D2D',
  },
  categoryTagTextActive: {
    color: '#FFFFFF',
  },
  filterToolbar: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(229, 231, 235, 0.3)',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  filterButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  filterButtonText: {
    fontSize: 14,
    color: '#6B7280',
  },
  advancedFilterButton: {
    padding: 8,
  },
  briefingPreview: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(229, 231, 235, 0.3)',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  briefingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  briefingTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D2D2D',
  },
  briefingTime: {
    fontSize: 14,
    color: '#6B7280',
  },
  briefingSummary: {
    gap: 16,
    marginBottom: 24,
  },
  newsItem: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  newsItemContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  newsItemNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#70533B',
    marginTop: 2,
  },
  newsItemDetails: {
    flex: 1,
  },
  newsItemTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2D2D2D',
    marginBottom: 8,
    lineHeight: 22,
  },
  newsItemSummary: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
    lineHeight: 20,
  },
  newsItemFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  newsItemCredibility: {
    fontSize: 12,
    color: '#6B7280',
  },
  newsItemSource: {
    fontSize: 14,
    color: '#70533B',
    textDecorationLine: 'underline',
  },
  viewFullBriefingButton: {
    backgroundColor: '#70533B',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  viewFullBriefingText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  subscriptionAlerts: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(229, 231, 235, 0.3)',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  alertsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  alertsTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  alertsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D2D2D',
  },
  alertCount: {
    backgroundColor: '#70533B',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    minWidth: 20,
    alignItems: 'center',
  },
  alertCountText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  alertContent: {
    gap: 12,
  },
  alertItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    backgroundColor: 'rgba(234, 210, 190, 0.2)',
    borderRadius: 8,
  },
  alertItemDetails: {
    flex: 1,
  },
  alertItemTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2D2D2D',
    marginBottom: 2,
  },
  alertItemCount: {
    fontSize: 12,
    color: '#6B7280',
  },
});

