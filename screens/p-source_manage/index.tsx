

import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, Alert, Switch, FlatList, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome5, FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

interface SourceItem {
  id: string;
  name: string;
  url: string;
  category: string;
  type: 'default' | 'custom';
  status: 'valid' | 'invalid' | 'pending';
  isEnabled: boolean;
}

interface CategoryItem {
  id: string;
  label: string;
  value: string;
}

const SourceManagePage: React.FC = () => {
  const router = useRouter();
  
  const [currentCategory, setCurrentCategory] = useState<string>('all');
  const [isAddSourceModalVisible, setIsAddSourceModalVisible] = useState<boolean>(false);
  const [isDeleteConfirmModalVisible, setIsDeleteConfirmModalVisible] = useState<boolean>(false);
  const [sourceToDelete, setSourceToDelete] = useState<SourceItem | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  
  const [newSourceForm, setNewSourceForm] = useState({
    name: '',
    url: '',
    category: 'domestic',
  });

  const categories: CategoryItem[] = [
    { id: 'all', label: '全部', value: 'all' },
    { id: 'domestic', label: '国内媒体', value: 'domestic' },
    { id: 'international', label: '国际媒体', value: 'international' },
    { id: 'policy', label: '政策发布', value: 'policy' },
    { id: 'industry', label: '行业报告', value: 'industry' },
    { id: 'custom', label: '自定义', value: 'custom' },
  ];

  const [sourceList, setSourceList] = useState<SourceItem[]>([
    {
      id: 'source-001',
      name: '财新网',
      url: 'https://www.caixin.com',
      category: 'domestic',
      type: 'default',
      status: 'valid',
      isEnabled: true,
    },
    {
      id: 'source-002',
      name: '第一财经',
      url: 'https://www.yicai.com',
      category: 'domestic',
      type: 'default',
      status: 'valid',
      isEnabled: true,
    },
    {
      id: 'source-003',
      name: 'Bloomberg',
      url: 'https://www.bloomberg.com',
      category: 'international',
      type: 'default',
      status: 'valid',
      isEnabled: true,
    },
    {
      id: 'source-004',
      name: 'Reuters',
      url: 'https://www.reuters.com',
      category: 'international',
      type: 'default',
      status: 'pending',
      isEnabled: false,
    },
    {
      id: 'source-005',
      name: '我的财经博客',
      url: 'https://myfinanceblog.com',
      category: 'custom',
      type: 'custom',
      status: 'invalid',
      isEnabled: false,
    },
  ]);

  const filteredSourceList = sourceList.filter(source => {
    if (currentCategory === 'all') return true;
    return source.category === currentCategory;
  });

  const groupedSources = categories
    .filter(cat => cat.value !== 'all')
    .map(category => ({
      title: category.label,
      data: sourceList.filter(source => source.category === category.value),
    }))
    .filter(group => group.data.length > 0);

  const handleBackPress = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    }
  }, [router]);

  const handleCategoryPress = useCallback((categoryValue: string) => {
    setCurrentCategory(categoryValue);
  }, []);

  const handleSourceToggle = useCallback((sourceId: string, isEnabled: boolean) => {
    setSourceList(prevList =>
      prevList.map(source =>
        source.id === sourceId ? { ...source, isEnabled } : source
      )
    );
  }, []);

  const handleRefreshValidity = useCallback((sourceId: string) => {
    setSourceList(prevList =>
      prevList.map(source =>
        source.id === sourceId ? { ...source, status: 'pending' } : source
      )
    );

    // 模拟验证过程
    setTimeout(() => {
      setSourceList(prevList =>
        prevList.map(source =>
          source.id === sourceId ? { ...source, status: 'valid' } : source
        )
      );
    }, 2000);
  }, []);

  const handleEditSource = useCallback((sourceId: string) => {
    console.log(`编辑来源: ${sourceId}`);
    Alert.alert('提示', '编辑功能开发中...');
  }, []);

  const handleDeleteSource = useCallback((source: SourceItem) => {
    setSourceToDelete(source);
    setIsDeleteConfirmModalVisible(true);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (sourceToDelete) {
      setSourceList(prevList =>
        prevList.filter(source => source.id !== sourceToDelete.id)
      );
      setIsDeleteConfirmModalVisible(false);
      setSourceToDelete(null);
      Alert.alert('成功', '来源删除成功！');
    }
  }, [sourceToDelete]);

  const handleCancelDelete = useCallback(() => {
    setIsDeleteConfirmModalVisible(false);
    setSourceToDelete(null);
  }, []);

  const handleTestSource = useCallback((sourceUrl: string) => {
    console.log(`测试链接: ${sourceUrl}`);
    Alert.alert('提示', '将在外部浏览器中打开链接');
  }, []);

  const handleAddSourcePress = useCallback(() => {
    setIsAddSourceModalVisible(true);
  }, []);

  const handleCancelAddSource = useCallback(() => {
    setIsAddSourceModalVisible(false);
    setNewSourceForm({
      name: '',
      url: '',
      category: 'domestic',
    });
  }, []);

  const handleAddSourceSubmit = useCallback(() => {
    if (newSourceForm.name.trim() && newSourceForm.url.trim()) {
      const newSource: SourceItem = {
        id: `source-${Date.now()}`,
        name: newSourceForm.name.trim(),
        url: newSourceForm.url.trim(),
        category: newSourceForm.category,
        type: 'custom',
        status: 'pending',
        isEnabled: false,
      };

      setSourceList(prevList => [...prevList, newSource]);
      setIsAddSourceModalVisible(false);
      setNewSourceForm({
        name: '',
        url: '',
        category: 'domestic',
      });
      Alert.alert('成功', '来源添加成功！');
    }
  }, [newSourceForm]);

  const handleAIGeneratePress = useCallback(() => {
    console.log('AI生成新的信息来源目录');
    Alert.alert('提示', '正在调用AI生成新的信息来源目录...');
  }, []);

  const handleDirectorySelectorPress = useCallback(() => {
    console.log('切换信息来源目录');
    Alert.alert('提示', '目录选择功能开发中...');
  }, []);

  const handleNewCategoryPress = useCallback(() => {
    console.log('新建分类');
    Alert.alert('提示', '功能开发中...');
  }, []);

  const handleEditCategoryPress = useCallback(() => {
    console.log('编辑分类');
    Alert.alert('提示', '功能开发中...');
  }, []);

  const handleNewDirectoryPress = useCallback(() => {
    console.log('新建目录');
    Alert.alert('提示', '功能开发中...');
  }, []);

  const handleManageDirectoryPress = useCallback(() => {
    console.log('管理目录');
    Alert.alert('提示', '功能开发中...');
  }, []);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    // 模拟刷新数据
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'valid':
        return <FontAwesome5 name="check-circle" size={16} color="#10B981" />;
      case 'invalid':
        return <FontAwesome5 name="times-circle" size={16} color="#EF4444" />;
      case 'pending':
        return <FontAwesome6 name="clock" size={16} color="#F59E0B" />;
      default:
        return <FontAwesome6 name="clock" size={16} color="#F59E0B" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'valid':
        return '有效';
      case 'invalid':
        return '失效';
      case 'pending':
        return '验证中';
      default:
        return '验证中';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'valid':
        return '#10B981';
      case 'invalid':
        return '#EF4444';
      case 'pending':
        return '#F59E0B';
      default:
        return '#F59E0B';
    }
  };

  const renderCategoryTab = ({ item }: { item: CategoryItem }) => (
    <TouchableOpacity
      style={[
        styles.categoryTab,
        currentCategory === item.value && styles.categoryTabActive,
      ]}
      onPress={() => handleCategoryPress(item.value)}
    >
      <Text
        style={[
          styles.categoryTabText,
          currentCategory === item.value && styles.categoryTabTextActive,
        ]}
      >
        {item.label}
      </Text>
    </TouchableOpacity>
  );

  const renderSourceItem = ({ item }: { item: SourceItem }) => (
    <View style={styles.sourceCard}>
      <View style={styles.sourceCardHeader}>
        <View style={styles.sourceCardHeaderLeft}>
          <View style={styles.sourceStatusContainer}>
            {getStatusIcon(item.status)}
            <Text style={[styles.sourceStatusText, { color: getStatusColor(item.status) }]}>
              {getStatusText(item.status)}
            </Text>
          </View>
          <View style={[styles.sourceTypeTag, item.type === 'custom' && styles.sourceTypeTagCustom]}>
            <Text style={[styles.sourceTypeTagText, item.type === 'custom' && styles.sourceTypeTagTextCustom]}>
              {item.type === 'default' ? '默认' : '自定义'}
            </Text>
          </View>
        </View>
        <Switch
          value={item.isEnabled}
          onValueChange={(value) => handleSourceToggle(item.id, value)}
          trackColor={{ false: '#E5E7EB', true: '#70533B' }}
          thumbColor="#FFFFFF"
        />
      </View>
      
      <Text style={styles.sourceName}>{item.name}</Text>
      <Text style={styles.sourceUrl}>{item.url}</Text>
      
      <View style={styles.sourceCardActions}>
        <View style={styles.sourceCardActionsLeft}>
          <TouchableOpacity
            style={styles.sourceActionButton}
            onPress={() => handleRefreshValidity(item.id)}
          >
            <FontAwesome5 name="sync-alt" size={12} color="#6B7280" />
            <Text style={styles.sourceActionButtonText}>刷新有效性</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.sourceActionButton}
            onPress={() => handleEditSource(item.id)}
          >
            <FontAwesome5 name="edit" size={12} color="#6B7280" />
            <Text style={styles.sourceActionButtonText}>编辑</Text>
          </TouchableOpacity>
          
          {item.type === 'custom' && (
            <TouchableOpacity
              style={styles.sourceActionButton}
              onPress={() => handleDeleteSource(item)}
            >
              <FontAwesome6 name="trash" size={12} color="#EF4444" />
              <Text style={[styles.sourceActionButtonText, styles.sourceActionButtonTextDanger]}>删除</Text>
            </TouchableOpacity>
          )}
        </View>
        
        <TouchableOpacity
          style={styles.testSourceButton}
          onPress={() => handleTestSource(item.url)}
        >
          <FontAwesome5 name="external-link-alt" size={12} color="#70533B" />
          <Text style={styles.testSourceButtonText}>测试链接</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderSourceGroup = ({ item }: { item: { title: string; data: SourceItem[] } }) => (
    <View style={styles.sourceGroup}>
      <Text style={styles.sourceGroupTitle}>{item.title}</Text>
      <View style={styles.sourceGroupContent}>
        {item.data.map(source => (
          <View key={source.id} style={styles.sourceItemWrapper}>
            {renderSourceItem({ item: source })}
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* 顶部导航栏 */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <FontAwesome6 name="arrow-left" size={18} color="#2D2D2D" />
        </TouchableOpacity>
        
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>信息来源管理</Text>
        </View>
        
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.aiGenerateButton} onPress={handleAIGeneratePress}>
            <FontAwesome5 name="magic" size={18} color="#70533B" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.directorySelector} onPress={handleDirectorySelectorPress}>
            <Text style={styles.directorySelectorText}>默认目录</Text>
            <FontAwesome6 name="chevron-down" size={12} color="#70533B" />
          </TouchableOpacity>
        </View>
      </View>

      {/* 分类标签区 */}
      <View style={styles.categoryTabsContainer}>
        <FlatList
          data={categories}
          renderItem={renderCategoryTab}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryTabsContent}
        />
      </View>

      {/* 分类操作区 */}
      <View style={styles.categoryActions}>
        <View style={styles.categoryActionsLeft}>
          <TouchableOpacity style={styles.newCategoryButton} onPress={handleNewCategoryPress}>
            <FontAwesome6 name="plus" size={12} color="#FFFFFF" />
            <Text style={styles.newCategoryButtonText}>新建分类</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.editCategoryButton} onPress={handleEditCategoryPress}>
            <FontAwesome5 name="edit" size={12} color="#70533B" />
            <Text style={styles.editCategoryButtonText}>编辑分类</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.categoryActionsRight}>
          <TouchableOpacity style={styles.newDirectoryButton} onPress={handleNewDirectoryPress}>
            <FontAwesome6 name="folder-plus" size={12} color="#70533B" />
            <Text style={styles.newDirectoryButtonText}>新建目录</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.manageDirectoryButton} onPress={handleManageDirectoryPress}>
            <FontAwesome6 name="folder" size={12} color="#70533B" />
            <Text style={styles.manageDirectoryButtonText}>管理目录</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 信息来源列表 */}
      {currentCategory === 'all' ? (
        <FlatList
          data={groupedSources}
          renderItem={renderSourceGroup}
          keyExtractor={(item) => item.title}
          contentContainerStyle={styles.mainContent}
          showsVerticalScrollIndicator={false}
          refreshing={isRefreshing}
          onRefresh={handleRefresh}
        />
      ) : (
        <FlatList
          data={filteredSourceList}
          renderItem={renderSourceItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.mainContent}
          showsVerticalScrollIndicator={false}
          refreshing={isRefreshing}
          onRefresh={handleRefresh}
        />
      )}

      {/* 添加来源按钮 */}
      <TouchableOpacity style={styles.addSourceButton} onPress={handleAddSourcePress}>
        <FontAwesome6 name="plus" size={20} color="#FFFFFF" />
      </TouchableOpacity>

      {/* 添加来源模态框 */}
      <Modal
        visible={isAddSourceModalVisible}
        transparent
        animationType="fade"
        onRequestClose={handleCancelAddSource}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>添加信息来源</Text>
            
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>来源名称</Text>
              <TextInput
                style={styles.formInput}
                value={newSourceForm.name}
                onChangeText={(text) => setNewSourceForm(prev => ({ ...prev, name: text }))}
                placeholder="请输入来源名称"
                placeholderTextColor="#9CA3AF"
              />
            </View>
            
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>来源链接</Text>
              <TextInput
                style={styles.formInput}
                value={newSourceForm.url}
                onChangeText={(text) => setNewSourceForm(prev => ({ ...prev, url: text }))}
                placeholder="https://"
                placeholderTextColor="#9CA3AF"
                keyboardType="url"
                autoCapitalize="none"
              />
            </View>
            
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>分类</Text>
              <View style={styles.categorySelector}>
                <Text style={styles.categorySelectorText}>
                  {categories.find(cat => cat.value === newSourceForm.category)?.label}
                </Text>
                <FontAwesome6 name="chevron-down" size={12} color="#6B7280" />
              </View>
            </View>
            
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.modalCancelButton} onPress={handleCancelAddSource}>
                <Text style={styles.modalCancelButtonText}>取消</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalConfirmButton} onPress={handleAddSourceSubmit}>
                <Text style={styles.modalConfirmButtonText}>添加</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* 删除确认模态框 */}
      <Modal
        visible={isDeleteConfirmModalVisible}
        transparent
        animationType="fade"
        onRequestClose={handleCancelDelete}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>确认删除</Text>
            <Text style={styles.deleteConfirmText}>
              确定要删除这个信息来源吗？此操作不可撤销。
            </Text>
            
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.modalCancelButton} onPress={handleCancelDelete}>
                <Text style={styles.modalCancelButtonText}>取消</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalDeleteButton} onPress={handleConfirmDelete}>
                <Text style={styles.modalDeleteButtonText}>删除</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default SourceManagePage;

