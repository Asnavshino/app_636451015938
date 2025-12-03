

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Modal, Alert, Linking, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome5, FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

interface ForumItem {
  id: string;
  name: string;
  url: string;
  notes: string;
  icon: string;
  iconColor: string;
  addedDate: string;
}

const ForumScreen = () => {
  const router = useRouter();
  
  const [forumList, setForumList] = useState<ForumItem[]>([
    {
      id: '1',
      name: '雪球',
      url: 'https://xueqiu.com',
      notes: '中国领先的投资交流社区，提供股票、基金等投资讨论',
      icon: 'snowflake',
      iconColor: '#3B82F6',
      addedDate: '2024年1月10日',
    },
    {
      id: '2',
      name: '微博广场',
      url: 'https://weibo.com',
      notes: '实时热点讨论，了解市场情绪和公众观点',
      icon: 'weibo',
      iconColor: '#EF4444',
      addedDate: '2024年1月8日',
    },
    {
      id: '3',
      name: 'Reddit',
      url: 'https://reddit.com',
      notes: '全球最大的讨论社区，获取国际市场观点和分析',
      icon: 'reddit',
      iconColor: '#F97316',
      addedDate: '2024年1月5日',
    },
    {
      id: '4',
      name: '东方财富网',
      url: 'https://eastmoney.com',
      notes: '专业的财经资讯和投资者交流平台',
      icon: 'chart-line',
      iconColor: '#10B981',
      addedDate: '2024年1月3日',
    },
  ]);

  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [currentDeleteForumId, setCurrentDeleteForumId] = useState<string | null>(null);
  const [forumName, setForumName] = useState('');
  const [forumUrl, setForumUrl] = useState('');
  const [forumNotes, setForumNotes] = useState('');

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  const handleAddForumPress = () => {
    setIsAddModalVisible(true);
  };

  const handleVisitForum = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('错误', '无法打开此链接');
      }
    } catch (error) {
      Alert.alert('错误', '打开链接时发生错误');
    }
  };

  const handleDeletePress = (forumId: string) => {
    setCurrentDeleteForumId(forumId);
    setIsDeleteModalVisible(true);
  };

  const handleConfirmDelete = () => {
    if (currentDeleteForumId) {
      setForumList(prevList => 
        prevList.filter(forum => forum.id !== currentDeleteForumId)
      );
      setCurrentDeleteForumId(null);
    }
    setIsDeleteModalVisible(false);
  };

  const handleCancelDelete = () => {
    setCurrentDeleteForumId(null);
    setIsDeleteModalVisible(false);
  };

  const handleCancelAdd = () => {
    setForumName('');
    setForumUrl('');
    setForumNotes('');
    setIsAddModalVisible(false);
  };

  const handleConfirmAdd = () => {
    if (forumName.trim() && forumUrl.trim()) {
      const currentDate = new Date();
      const dateString = `${currentDate.getFullYear()}年${currentDate.getMonth() + 1}月${currentDate.getDate()}日`;
      
      const newForum: ForumItem = {
        id: Date.now().toString(),
        name: forumName.trim(),
        url: forumUrl.trim(),
        notes: forumNotes.trim() || '暂无备注信息',
        icon: 'globe',
        iconColor: '#70533B',
        addedDate: dateString,
      };
      
      setForumList(prevList => [...prevList, newForum]);
      setForumName('');
      setForumUrl('');
      setForumNotes('');
      setIsAddModalVisible(false);
    }
  };

  const renderForumItem = (forum: ForumItem) => (
    <View key={forum.id} style={styles.forumCard}>
      <View style={styles.forumContent}>
        <View style={styles.forumInfo}>
          <View style={styles.forumHeader}>
            <FontAwesome6 
              name={forum.icon as any} 
              size={20} 
              color={forum.iconColor} 
              style={styles.forumIcon} 
            />
            <Text style={styles.forumName}>{forum.name}</Text>
          </View>
          <Text style={styles.forumNotes}>{forum.notes}</Text>
          <View style={styles.forumDate}>
            <FontAwesome6 name="clock" size={12} color="#6B7280" />
            <Text style={styles.forumDateText}>{forum.addedDate}添加</Text>
          </View>
        </View>
        <View style={styles.forumActions}>
          <TouchableOpacity 
            style={styles.visitButton}
            onPress={() => handleVisitForum(forum.url)}
          >
            <FontAwesome5 name="external-link-alt" size={12} color="#FFFFFF" />
            <Text style={styles.visitButtonText}>访问</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.deleteButton}
            onPress={() => handleDeletePress(forum.id)}
          >
            <FontAwesome6 name="trash" size={16} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <FontAwesome6 name="bookmark" size={64} color="#6B7280" />
      <Text style={styles.emptyStateTitle}>暂无收藏的论坛</Text>
      <Text style={styles.emptyStateSubtitle}>添加您常用的论坛链接，方便快速访问</Text>
      <TouchableOpacity style={styles.emptyAddButton} onPress={handleAddForumPress}>
        <FontAwesome6 name="plus" size={16} color="#FFFFFF" />
        <Text style={styles.emptyAddButtonText}>添加论坛</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* 顶部导航栏 */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <FontAwesome6 name="arrow-left" size={18} color="#2D2D2D" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>论坛收藏</Text>
        <TouchableOpacity style={styles.addButton} onPress={handleAddForumPress}>
          <FontAwesome6 name="plus" size={18} color="#70533B" />
        </TouchableOpacity>
      </View>

      {/* 主要内容区域 */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {forumList.length > 0 ? (
          <View style={styles.forumList}>
            {forumList.map(renderForumItem)}
          </View>
        ) : (
          renderEmptyState()
        )}
      </ScrollView>

      {/* 添加论坛模态框 */}
      <Modal
        visible={isAddModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCancelAdd}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>添加论坛</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>论坛名称</Text>
              <TextInput
                style={styles.textInput}
                value={forumName}
                onChangeText={setForumName}
                placeholder="请输入论坛名称"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>论坛链接</Text>
              <TextInput
                style={styles.textInput}
                value={forumUrl}
                onChangeText={setForumUrl}
                placeholder="https://"
                placeholderTextColor="#9CA3AF"
                keyboardType="url"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>备注（可选）</Text>
              <TextInput
                style={[styles.textInput, styles.textArea]}
                value={forumNotes}
                onChangeText={setForumNotes}
                placeholder="添加备注信息..."
                placeholderTextColor="#9CA3AF"
                multiline={true}
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelButton} onPress={handleCancelAdd}>
                <Text style={styles.cancelButtonText}>取消</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmAdd}>
                <Text style={styles.confirmButtonText}>添加</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* 删除确认模态框 */}
      <Modal
        visible={isDeleteModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCancelDelete}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.deleteModalContent}>
            <Text style={styles.deleteModalTitle}>删除论坛</Text>
            <Text style={styles.deleteModalMessage}>
              确定要删除这个论坛收藏吗？此操作无法撤销。
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelButton} onPress={handleCancelDelete}>
                <Text style={styles.cancelButtonText}>取消</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.deleteConfirmButton} onPress={handleConfirmDelete}>
                <Text style={styles.deleteConfirmButtonText}>删除</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default ForumScreen;

