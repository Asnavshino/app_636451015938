

import { StyleSheet, Platform } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4EFEB',
  },
  
  // 顶部导航栏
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
  
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D2D2D',
  },
  
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  
  aiGenerateButton: {
    padding: 8,
  },
  
  directorySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#EAD2BE',
    borderRadius: 8,
  },
  
  directorySelectorText: {
    fontSize: 14,
    color: '#70533B',
  },
  
  // 分类标签区
  categoryTabsContainer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  
  categoryTabsContent: {
    paddingHorizontal: 24,
    gap: 12,
  },
  
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F4EFEB',
  },
  
  categoryTabActive: {
    backgroundColor: '#70533B',
  },
  
  categoryTabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  
  categoryTabTextActive: {
    color: '#FFFFFF',
  },
  
  // 分类操作区
  categoryActions: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  
  categoryActionsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  
  categoryActionsRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  
  newCategoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#70533B',
    borderRadius: 8,
  },
  
  newCategoryButtonText: {
    fontSize: 14,
    color: '#FFFFFF',
  },
  
  editCategoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#EAD2BE',
    borderRadius: 8,
  },
  
  editCategoryButtonText: {
    fontSize: 14,
    color: '#70533B',
  },
  
  newDirectoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F4EFEB',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  
  newDirectoryButtonText: {
    fontSize: 14,
    color: '#70533B',
  },
  
  manageDirectoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F4EFEB',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  
  manageDirectoryButtonText: {
    fontSize: 14,
    color: '#70533B',
  },
  
  // 主要内容
  mainContent: {
    padding: 24,
    gap: 16,
  },
  
  // 来源组
  sourceGroup: {
    gap: 16,
  },
  
  sourceGroupTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D2D2D',
  },
  
  sourceGroupContent: {
    gap: 12,
  },
  
  sourceItemWrapper: {
    marginBottom: 12,
  },
  
  // 来源卡片
  sourceCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    padding: 16,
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
        elevation: 2,
      },
    }),
  },
  
  sourceCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  
  sourceCardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  
  sourceStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  
  sourceStatusText: {
    fontSize: 14,
    color: '#6B7280',
  },
  
  sourceTypeTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#EAD2BE',
    borderRadius: 12,
  },
  
  sourceTypeTagCustom: {
    backgroundColor: '#F4EFEB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  
  sourceTypeTagText: {
    fontSize: 12,
    color: '#70533B',
  },
  
  sourceTypeTagTextCustom: {
    color: '#70533B',
  },
  
  sourceName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2D2D2D',
    marginBottom: 8,
  },
  
  sourceUrl: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
  },
  
  sourceCardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  
  sourceCardActionsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  
  sourceActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  
  sourceActionButtonText: {
    fontSize: 12,
    color: '#6B7280',
  },
  
  sourceActionButtonTextDanger: {
    color: '#EF4444',
  },
  
  testSourceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  
  testSourceButtonText: {
    fontSize: 12,
    color: '#70533B',
  },
  
  // 添加来源按钮
  addSourceButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    backgroundColor: '#70533B',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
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
  
  // 模态框
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
  },
  
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D2D2D',
    marginBottom: 16,
  },
  
  // 表单
  formGroup: {
    marginBottom: 16,
  },
  
  formLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2D2D2D',
    marginBottom: 8,
  },
  
  formInput: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#2D2D2D',
    backgroundColor: '#FFFFFF',
  },
  
  categorySelector: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
  },
  
  categorySelectorText: {
    fontSize: 16,
    color: '#2D2D2D',
  },
  
  // 删除确认文本
  deleteConfirmText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 24,
    lineHeight: 20,
  },
  
  // 模态框操作按钮
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    paddingTop: 16,
  },
  
  modalCancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    alignItems: 'center',
  },
  
  modalCancelButtonText: {
    fontSize: 16,
    color: '#6B7280',
  },
  
  modalConfirmButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#70533B',
    borderRadius: 12,
    alignItems: 'center',
  },
  
  modalConfirmButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  
  modalDeleteButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#EF4444',
    borderRadius: 12,
    alignItems: 'center',
  },
  
  modalDeleteButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
});

