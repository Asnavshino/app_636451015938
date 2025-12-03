

import { StyleSheet, Platform } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4EFEB',
  },
  keyboardAvoidingView: {
    flex: 1,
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
  headerButton: {
    padding: 8,
    marginHorizontal: -8,
  },
  headerIcon: {
    fontSize: 18,
    color: '#2D2D2D',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D2D2D',
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 120,
  },
  newsHeaderCard: {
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
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  newsHeaderTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  newsNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#70533B',
    marginRight: 12,
  },
  newsInfo: {
    flex: 1,
  },
  newsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D2D2D',
    marginBottom: 8,
    lineHeight: 24,
  },
  newsMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  newsMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  newsMetaIcon: {
    fontSize: 12,
    color: '#6B7280',
    marginRight: 4,
  },
  newsMetaText: {
    fontSize: 14,
    color: '#6B7280',
  },
  credibilitySection: {
    backgroundColor: 'rgba(234, 210, 190, 0.2)',
    borderRadius: 12,
    padding: 16,
  },
  credibilityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  credibilityLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2D2D2D',
  },
  credibilityScore: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#70533B',
  },
  credibilityBarContainer: {
    marginBottom: 12,
  },
  credibilityBarBackground: {
    width: '100%',
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  credibilityBarFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 4,
  },
  credibilityFactors: {
    flexDirection: 'row',
    gap: 16,
  },
  credibilityFactorColumn: {
    flex: 1,
  },
  credibilityFactorLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  credibleFactor: {
    fontSize: 14,
    color: '#059669',
    marginBottom: 2,
  },
  nonCredibleFactor: {
    fontSize: 14,
    color: '#DC2626',
    marginBottom: 2,
  },
  sectionCard: {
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
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  sectionHeader: {
    backgroundColor: '#F4EFEB',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionIcon: {
    fontSize: 16,
    color: '#70533B',
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#70533B',
  },
  sectionContent: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 16,
  },
  departmentInfo: {
    gap: 16,
  },
  departmentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  departmentIcon: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(112, 83, 59, 0.2)',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  departmentIconImage: {
    fontSize: 20,
    color: '#70533B',
  },
  departmentDetails: {
    flex: 1,
  },
  departmentName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2D2D2D',
    marginBottom: 2,
  },
  departmentType: {
    fontSize: 14,
    color: '#6B7280',
  },
  departmentResponsibilities: {
    backgroundColor: 'rgba(234, 210, 190, 0.1)',
    borderRadius: 12,
    padding: 16,
  },
  departmentResponsibilitiesTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2D2D2D',
    marginBottom: 8,
  },
  departmentResponsibilitiesText: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  industryImpactGrid: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  industryImpactItem: {
    flex: 1,
    backgroundColor: '#F0FDF4',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  industryImpactItemYellow: {
    backgroundColor: '#FFFBEB',
  },
  industryImpactItemBlue: {
    backgroundColor: '#EFF6FF',
  },
  industryImpactLevel: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 4,
  },
  industryImpactLevelYellow: {
    color: '#D97706',
  },
  industryImpactLevelBlue: {
    color: '#2563EB',
  },
  industryImpactName: {
    fontSize: 14,
    color: '#6B7280',
  },
  industryImpactDetails: {
    backgroundColor: 'rgba(234, 210, 190, 0.1)',
    borderRadius: 12,
    padding: 16,
  },
  industryImpactDetailsTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2D2D2D',
    marginBottom: 8,
  },
  industryImpactDetailItem: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  impactFactorGrid: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 16,
  },
  impactFactorItem: {
    flex: 1,
    alignItems: 'center',
  },
  impactFactorValue: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#70533B',
    marginBottom: 4,
  },
  impactFactorLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  formulaButton: {
    backgroundColor: 'rgba(234, 210, 190, 0.2)',
    borderRadius: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  formulaButtonIcon: {
    fontSize: 16,
    color: '#70533B',
  },
  formulaButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#70533B',
  },
  marketSentimentGrid: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  sentimentItem: {
    flex: 1,
    alignItems: 'center',
  },
  sentimentTag: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 8,
  },
  sentimentPositive: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
  },
  sentimentNeutral: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
  },
  sentimentNegative: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  sentimentText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#059669',
  },
  sentimentPlatform: {
    fontSize: 12,
    color: '#6B7280',
  },
  marketSentimentDetails: {
    backgroundColor: 'rgba(234, 210, 190, 0.1)',
    borderRadius: 12,
    padding: 16,
  },
  marketSentimentDetailsTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2D2D2D',
    marginBottom: 12,
  },
  marketSentimentOpinion: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  marketSentimentOpinionBorder: {
    width: 4,
    backgroundColor: '#10B981',
    borderRadius: 2,
    marginRight: 12,
  },
  marketSentimentOpinionBorderBlue: {
    backgroundColor: '#3B82F6',
  },
  marketSentimentOpinionContent: {
    flex: 1,
  },
  marketSentimentOpinionText: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 4,
  },
  marketSentimentOpinionSource: {
    fontSize: 12,
    color: '#6B7280',
  },
  scenarioPositiveCard: {
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#BBF7D0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  scenarioNeutralCard: {
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FED7AA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  scenarioNegativeCard: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  scenarioHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  scenarioPositiveIcon: {
    fontSize: 16,
    color: '#059669',
    marginRight: 8,
  },
  scenarioNeutralIcon: {
    fontSize: 16,
    color: '#D97706',
    marginRight: 8,
  },
  scenarioNegativeIcon: {
    fontSize: 16,
    color: '#DC2626',
    marginRight: 8,
  },
  scenarioPositiveTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#065F46',
  },
  scenarioNeutralTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#92400E',
  },
  scenarioNegativeTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#991B1B',
  },
  scenarioPositiveDescription: {
    fontSize: 14,
    color: '#047857',
    lineHeight: 20,
  },
  scenarioNeutralDescription: {
    fontSize: 14,
    color: '#B45309',
    lineHeight: 20,
  },
  scenarioNegativeDescription: {
    fontSize: 14,
    color: '#B91C1C',
    lineHeight: 20,
  },
  forumLink: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  forumLinkContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  forumLinkLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  forumLinkIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  forumLinkIconRed: {
    backgroundColor: '#FEE2E2',
  },
  forumLinkIconBlue: {
    backgroundColor: '#DBEAFE',
  },
  forumLinkIconImage: {
    fontSize: 16,
    color: '#DC2626',
  },
  forumLinkInfo: {
    flex: 1,
  },
  forumLinkName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2D2D2D',
    marginBottom: 2,
  },
  forumLinkTopic: {
    fontSize: 14,
    color: '#6B7280',
  },
  forumLinkExternalIcon: {
    fontSize: 14,
    color: '#6B7280',
  },
  bottomSpacing: {
    height: 24,
  },
  originalArticleButtonContainer: {
    position: 'absolute',
    bottom: 80,
    left: 24,
    right: 24,
    zIndex: 30,
  },
  originalArticleButton: {
    backgroundColor: '#70533B',
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  originalArticleButtonIcon: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  originalArticleButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  bottomInputContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    padding: 16,
    zIndex: 40,
  },
  bottomInputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
  },
  bottomInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: '#2D2D2D',
    maxHeight: 100,
    textAlignVertical: 'top',
  },
  sendButton: {
    backgroundColor: '#70533B',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonIcon: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  sendButtonIconDisabled: {
    opacity: 0.5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  menuModal: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  menuModalHandle: {
    width: 48,
    height: 4,
    backgroundColor: '#D1D5DB',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 24,
  },
  menuModalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 4,
  },
  menuModalItemIcon: {
    fontSize: 18,
    color: '#70533B',
    marginRight: 12,
  },
  menuModalItemIconCancel: {
    fontSize: 18,
    color: '#6B7280',
    marginRight: 12,
  },
  menuModalItemText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2D2D2D',
  },
  menuModalItemTextCancel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6B7280',
  },
  formulaModal: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    maxHeight: '80%',
  },
  formulaModalHandle: {
    width: 48,
    height: 4,
    backgroundColor: '#D1D5DB',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 24,
  },
  formulaModalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D2D2D',
    marginBottom: 16,
  },
  formulaModalContent: {
    gap: 16,
  },
  formulaModalFormula: {
    backgroundColor: 'rgba(234, 210, 190, 0.1)',
    borderRadius: 12,
    padding: 16,
  },
  formulaModalFormulaTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2D2D2D',
    marginBottom: 8,
  },
  formulaModalFormulaText: {
    fontSize: 14,
    color: '#6B7280',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  formulaModalParameters: {
    gap: 8,
  },
  formulaModalParametersTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2D2D2D',
  },
  formulaModalParameterItem: {
    fontSize: 14,
    color: '#6B7280',
  },
  formulaModalCloseButton: {
    backgroundColor: '#70533B',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formulaModalCloseButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});

