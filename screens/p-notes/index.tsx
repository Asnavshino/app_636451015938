

import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Modal, Alert, RefreshControl, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';
import { NoteItem } from './types';
import NoteCard from './components/NoteCard';
import ContextMenu from './components/ContextMenu';
import DeleteModal from './components/DeleteModal';

const NotesScreen = () => {
  const router = useRouter();
  
  // 状态管理
  const [searchText, setSearchText] = useState('');
  const [isContextMenuVisible, setIsContextMenuVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [contextMenuPosition, setContextMenuPosition] = useState({ x: 0, y: 0 });
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  // 模拟笔记数据
  const [notesData, setNotesData] = useState<NoteItem[]>([
    {
      id: '001',
      title: '美联储政策分析',
      content: '美联储维持利率不变的决定反映了当前经济环境的复杂性。通胀数据虽然有所回落，但仍高于目标水平，这使得美联储在政策制定上保持谨慎...',
      source: '2024年1月15日简报',
      date: '2024年1月15日 14:30'
    },
    {
      id: '002',
      title: '中国央行降准影响',
      content: '降准0.5个百分点将释放约1万亿元流动性，这对当前经济形势下的企业融资成本降低有积极作用。特别是对中小企业来说，资金压力有望得到缓解...',
      source: '2024年1月15日简报',
      date: '2024年1月15日 15:45'
    },
    {
      id: '003',
      title: '新基建投资机会',
      content: '发改委发布的新基建投资指导意见明确了未来三年的投资重点，数字化转型和绿色发展将是两大核心方向。这为相关产业链带来了重要的投资机会...',
      source: '2024年1月15日简报',
      date: '2024年1月15日 16:20'
    },
    {
      id: '004',
      title: '欧盟英国贸易协议',
      content: '欧盟与英国就北爱尔兰贸易协议达成新共识，这一突破有望缓解长期以来的贸易摩擦。对于企业来说，贸易流程的简化将降低合规成本...',
      source: '2024年1月15日简报',
      date: '2024年1月15日 17:10'
    },
    {
      id: '005',
      title: '全球央行政策分化',
      content: '当前全球主要央行的政策走向出现明显分化，美联储保持观望，中国央行采取宽松措施，欧洲央行则面临通胀和经济增长的双重压力...',
      source: '2024年1月15日简报 - 深度解读',
      date: '2024年1月15日 18:30'
    }
  ]);

  // 过滤后的笔记数据
  const filteredNotes = notesData.filter(note => 
    searchText === '' || 
    note.title.toLowerCase().includes(searchText.toLowerCase()) ||
    note.content.toLowerCase().includes(searchText.toLowerCase())
  );

  // 事件处理函数
  const handleBackPress = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    }
  }, [router]);

  const handleNotePress = useCallback((noteId: string) => {
    // 跳转到笔记详情页
    console.log('跳转到笔记详情页，笔记ID：', noteId);
    // router.push(`/p-note_detail?note_id=${noteId}`);
  }, []);

  const handleNoteLongPress = useCallback((noteId: string, x: number, y: number) => {
    setSelectedNoteId(noteId);
    setContextMenuPosition({ x, y });
    setIsContextMenuVisible(true);
  }, []);

  const handleMoreButtonPress = useCallback((noteId: string, x: number, y: number) => {
    setSelectedNoteId(noteId);
    setContextMenuPosition({ x, y });
    setIsContextMenuVisible(true);
  }, []);

  const handleEditNote = useCallback(() => {
    setIsContextMenuVisible(false);
    if (selectedNoteId) {
      console.log('编辑笔记，笔记ID：', selectedNoteId);
      // router.push(`/p-note_edit?note_id=${selectedNoteId}`);
    }
  }, [selectedNoteId]);

  const handleDeleteNote = useCallback(() => {
    setIsContextMenuVisible(false);
    setIsDeleteModalVisible(true);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (selectedNoteId) {
      setNotesData(prevNotes => prevNotes.filter(note => note.id !== selectedNoteId));
      console.log('删除笔记，笔记ID：', selectedNoteId);
    }
    setIsDeleteModalVisible(false);
    setSelectedNoteId(null);
  }, [selectedNoteId]);

  const handleCancelDelete = useCallback(() => {
    setIsDeleteModalVisible(false);
  }, []);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      // 模拟刷新数据
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('刷新笔记数据');
    } catch (error) {
      console.error('刷新失败:', error);
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  const renderNoteItem = useCallback(({ item }: { item: NoteItem }) => (
    <NoteCard
      note={item}
      searchText={searchText}
      onPress={() => handleNotePress(item.id)}
      onLongPress={(x, y) => handleNoteLongPress(item.id, x, y)}
      onMorePress={(x, y) => handleMoreButtonPress(item.id, x, y)}
    />
  ), [searchText, handleNotePress, handleNoteLongPress, handleMoreButtonPress]);

  const renderEmptyState = () => {
    if (searchText !== '' && filteredNotes.length === 0) {
      return (
        <View style={styles.emptyStateContainer}>
          <FontAwesome6 name="magnifying-glass" size={60} color="#6B7280" />
          <Text style={styles.emptyStateTitle}>未找到相关笔记</Text>
          <Text style={styles.emptyStateSubtitle}>请尝试其他关键词</Text>
        </View>
      );
    }

    if (notesData.length === 0) {
      return (
        <View style={styles.emptyStateContainer}>
          <FontAwesome6 name="note-sticky" size={60} color="#6B7280" />
          <Text style={styles.emptyStateTitle}>暂无笔记</Text>
          <Text style={styles.emptyStateSubtitle}>在阅读简报时长按文本可添加笔记</Text>
        </View>
      );
    }

    return null;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 顶部导航栏 */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <FontAwesome6 name="arrow-left" size={18} color="#2D2D2D" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>我的笔记</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      {/* 搜索栏 */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <FontAwesome6 name="magnifying-glass" size={16} color="#6B7280" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="搜索笔记内容..."
            value={searchText}
            onChangeText={setSearchText}
            placeholderTextColor="#6B7280"
          />
        </View>
      </View>

      {/* 主要内容区域 */}
      <FlatList
        data={filteredNotes}
        renderItem={renderNoteItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmptyState}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor="#70533B"
            colors={['#70533B']}
          />
        }
      />

      {/* 右键菜单 */}
      <ContextMenu
        visible={isContextMenuVisible}
        position={contextMenuPosition}
        onEdit={handleEditNote}
        onDelete={handleDeleteNote}
        onClose={() => setIsContextMenuVisible(false)}
      />

      {/* 删除确认对话框 */}
      <DeleteModal
        visible={isDeleteModalVisible}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </SafeAreaView>
  );
};

export default NotesScreen;

