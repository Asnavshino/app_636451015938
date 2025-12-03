

import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Modal, Alert, Linking, RefreshControl, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';
import NewsItem from './components/NewsItem';
import FilterChip from './components/FilterChip';
import SubscriptionAlert from './components/SubscriptionAlert';
import DataTable from './components/DataTable';

interface NewsItemData {
  id: string;
  title: string;
  content: string;
  credibility: number;
  credibilityText: string;
  source: string;
  sourceUrl: string;
}

interface DataRow {
  indicator: string;
  currentValue: string;
  change: string;
  isPositive: boolean;
}

const BriefDetailScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const textInputRef = useRef<TextInput>(null);

  // 状态管理
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const [discussionInputText, setDiscussionInputText] = useState('');
  const [activeFilterId, setActiveFilterId] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // 模拟数据
  const dailyFocusNews: NewsItemData[] = [
    {
      id: '01',
      title: '美联储维持利率不变，市场关注后续政策走向',
      content: '美联储在最新会议中决定维持基准利率不变，强调通胀数据仍需观察，市场预期未来可能的降息路径...',
      credibility: 92,
      credibilityText: '多方信源验证，权威机构发布',
      source: 'Bloomberg',
      sourceUrl: 'https://www.bloomberg.com',
    },
  ];

  const chinaNews: NewsItemData[] = [
    {
      id: '02',
      title: '央行降准0.5个百分点，释放流动性约1万亿元',
      content: '中国人民银行决定下调存款准备金率0.5个百分点，旨在增强市场流动性，支持实体经济发展...',
      credibility: 98,
      credibilityText: '官方发布，多方信源验证',
      source: '财新网',
      sourceUrl: 'https://www.caixin.com',
    },
    {
      id: '03',
      title: '发改委发布新基建投资指导意见',
      content: '国家发改委发布关于加快新型基础设施建设的指导意见，明确未来三年投资重点方向...',
      credibility: 95,
      credibilityText: '政府发布，权威媒体报道',
      source: '第一财经',
      sourceUrl: 'https://www.yicai.com',
    },
  ];

  const internationalNews: NewsItemData[] = [
    {
      id: '04',
      title: '欧盟与英国就北爱尔兰贸易协议达成新共识',
      content: '欧盟和英国政府就北爱尔兰边界贸易问题达成新的协议，有望缓解长期以来的贸易摩擦...',
      credibility: 88,
      credibilityText: '多方信源，官方确认',
      source: 'Reuters',
      sourceUrl: 'https://www.reuters.com',
    },
  ];

  const policyNews: NewsItemData[] = [
    {
      id: '05',
      title: '中国证监会发布资本市场支持科技创新新规',
      content: '中国证监会发布关于进一步支持科技创新企业在资本市场发展的指导意见，优化上市标准...',
      credibility: 96,
      credibilityText: '官方发布，权威媒体报道',
      source: '证监会官网',
      sourceUrl: 'https://www.csrc.gov.cn',
    },
  ];

  const trackingNews: NewsItemData[] = [
    {
      id: '06',
      title: '中美贸易谈判进展持续关注',
      content: '中美双方继续保持沟通，市场期待在关键议题上取得突破...',
      credibility: 85,
      credibilityText: '多方信源，持续关注',
      source: '金融时报',
      sourceUrl: 'https://www.ft.com',
    },
  ];

  const dataOverview: DataRow[] = [
    { indicator: '中国CPI', currentValue: '0.8%', change: '+0.2%', isPositive: true },
    { indicator: '美国CPI', currentValue: '3.1%', change: '-0.1%', isPositive: false },
    { indicator: '美元指数', currentValue: '102.5', change: '+0.3%', isPositive: true },
    { indicator: '10年期美债收益率', currentValue: '3.95%', change: '-0.05%', isPositive: false },
    { indicator: '布伦特原油', currentValue: '$78.2', change: '+1.2%', isPositive: true },
    { indicator: '人民币汇率', currentValue: '7.18', change: '-0.1%', isPositive: false },
  ];

  const filterOptions = [
    { id: 'time', label: '24小时' },
    { id: 'source', label: '全部来源' },
    { id: 'credibility', label: '可信度' },
    { id: 'impact', label: '影响范围' },
    { id: 'clear', label: '清除筛选' },
  ];

  // 事件处理函数
  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  const handleMenuPress = () => {
    setIsMenuVisible(!isMenuVisible);
  };

  const handleAddNotePress = () => {
    setIsMenuVisible(false);
    Alert.alert('添加笔记', '添加笔记功能');
  };

  const handleForumPress = () => {
    setIsMenuVisible(false);
    router.push('/p-forum');
  };

  const handleFilterPress = (filterId: string) => {
    if (filterId === 'clear') {
      setActiveFilterId(null);
    } else {
      setActiveFilterId(filterId);
    }
  };

  const handleDiscussionInputFocus = () => {
    // 可以在这里添加输入框获得焦点时的逻辑
  };

  const handleSendPress = () => {
    const trimmedText = discussionInputText.trim();
    if (trimmedText) {
      const newsId = trimmedText.replace(/[^\d]/g, '');
      if (newsId) {
        router.push(`/p-deep_discuss?news_id=${encodeURIComponent(newsId)}`);
      } else {
        Alert.alert('提示', '请输入有效的新闻编号');
      }
    }
    setDiscussionInputText('');
    textInputRef.current?.blur();
  };

  const handleNewsItemDiscussPress = (newsId: string) => {
    setDiscussionInputText(newsId);
    textInputRef.current?.focus();
  };

  const handleSourceLinkPress = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('错误', '无法打开链接');
      }
    } catch (error) {
      Alert.alert('错误', '打开链接时发生错误');
    }
  };

  const handleSubscriptionAlertPress = () => {
    Alert.alert('订阅提醒', '查看包含"美联储"的3条新闻');
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // 模拟刷新数据
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  const renderNewsSection = (
    title: string,
    icon: string,
    newsItems: NewsItemData[],
    sectionStyle?: any
  ) => (
    <View style={[styles.newsSection, sectionStyle]}>
      <View style={styles.sectionHeader}>
        <FontAwesome6 name={icon} size={16} color="#70533B" />
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <View style={styles.newsList}>
        {newsItems.map((item) => (
          <NewsItem
            key={item.id}
            newsItem={item}
            onDiscussPress={handleNewsItemDiscussPress}
            onSourceLinkPress={handleSourceLinkPress}
          />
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
        <Text style={styles.headerTitle}>2024年1月15日简报</Text>
        <TouchableOpacity style={styles.menuButton} onPress={handleMenuPress}>
          <FontAwesome6 name="ellipsis-vertical" size={18} color="#2D2D2D" />
        </TouchableOpacity>
      </View>

      {/* 菜单下拉模态框 */}
      <Modal
        visible={isMenuVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsMenuVisible(false)}
      >
        <TouchableOpacity
          style={styles.menuModalOverlay}
          activeOpacity={1}
          onPress={() => setIsMenuVisible(false)}
        >
          <View style={styles.menuDropdown}>
            <TouchableOpacity style={styles.menuItem} onPress={handleAddNotePress}>
              <FontAwesome6 name="note-sticky" size={14} color="#2D2D2D" />
              <Text style={styles.menuItemText}>添加笔记</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem} onPress={handleForumPress}>
              <FontAwesome6 name="comments" size={14} color="#2D2D2D" />
              <Text style={styles.menuItemText}>论坛</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 筛选工具栏 */}
      <View style={styles.filterToolbar}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScrollContent}
        >
          {filterOptions.map((option) => (
            <FilterChip
              key={option.id}
              label={option.label}
              isActive={activeFilterId === option.id}
              onPress={() => handleFilterPress(option.id)}
            />
          ))}
        </ScrollView>
      </View>

      {/* 主要内容区域 */}
      <ScrollView
        style={styles.mainContent}
        contentContainerStyle={styles.mainContentContainer}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
        }
      >
        {/* 订阅提醒 */}
        <SubscriptionAlert onPress={handleSubscriptionAlertPress} />

        {/* 当日重点 */}
        {renderNewsSection('当日重点', 'star', dailyFocusNews)}

        {/* 中国要闻 */}
        {renderNewsSection('中国要闻', 'flag', chinaNews)}

        {/* 国际要闻 */}
        {renderNewsSection('国际要闻', 'globe', internationalNews)}

        {/* 政策变动 */}
        {renderNewsSection('政策变动', 'gavel', policyNews)}

        {/* 深度解读 */}
        <View style={styles.newsSection}>
          <View style={styles.sectionHeader}>
            <FontAwesome6 name="magnifying-glass" size={16} color="#70533B" />
            <Text style={styles.sectionTitle}>深度解读</Text>
          </View>
          <View style={styles.analysisContent}>
            <Text style={styles.analysisText}>
              当前全球央行政策分化明显，美联储维持观望态度，而中国央行采取更为积极的宽松措施。这种政策差异将对全球资本流动和汇率走势产生深远影响。投资者需密切关注主要经济体的通胀数据变化，以及地缘政治风险对市场情绪的影响。
            </Text>
            <Text style={styles.analysisText}>
              从长远来看，新基建投资将成为推动经济增长的重要引擎，特别是在数字化转型和绿色发展领域。企业应积极布局相关产业链，把握政策红利带来的投资机会。
            </Text>
            <Text style={styles.analysisText}>
              值得注意的是，欧盟与英国的贸易协议达成，可能为全球贸易关系缓和提供积极信号，有助于稳定市场预期。
            </Text>
          </View>
        </View>

        {/* 持续跟踪 */}
        {renderNewsSection('持续跟踪', 'clock', trackingNews)}

        {/* 投资与政策影响 */}
        <View style={styles.newsSection}>
          <View style={styles.sectionHeader}>
            <FontAwesome6 name="chart-line" size={16} color="#70533B" />
            <Text style={styles.sectionTitle}>投资与政策影响</Text>
          </View>
          <View style={styles.analysisContent}>
            <Text style={styles.analysisText}>
              <Text style={styles.analysisBold}>股市影响：</Text>
              央行降准释放流动性，预计将对A股市场形成支撑，特别是银行、地产等利率敏感型板块。
            </Text>
            <Text style={styles.analysisText}>
              <Text style={styles.analysisBold}>债市影响：</Text>
              流动性宽松环境下，债券收益率可能进一步下行，利好债券市场。
            </Text>
            <Text style={styles.analysisText}>
              <Text style={styles.analysisBold}>行业机会：</Text>
              新基建相关产业链，包括5G、数据中心、新能源等领域有望受益。
            </Text>
            <Text style={styles.analysisText}>
              <Text style={styles.analysisBold}>风险提示：</Text>
              需关注美联储政策转向风险及地缘政治不确定性。
            </Text>
          </View>
        </View>

        {/* 数据一览 */}
        <View style={styles.newsSection}>
          <View style={styles.sectionHeader}>
            <FontAwesome6 name="chart-simple" size={16} color="#70533B" />
            <Text style={styles.sectionTitle}>数据一览</Text>
          </View>
          <DataTable data={dataOverview} />
        </View>
      </ScrollView>

      {/* 底部输入框 */}
      <View style={styles.bottomInputContainer}>
        <View style={styles.inputWrapper}>
          <TextInput
            ref={textInputRef}
            style={styles.textInput}
            placeholder="输入新闻编号进行深度讨论（如：03 或 深入 03）"
            placeholderTextColor="#9CA3AF"
            value={discussionInputText}
            onChangeText={setDiscussionInputText}
            onFocus={handleDiscussionInputFocus}
            onSubmitEditing={handleSendPress}
            returnKeyType="send"
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleSendPress}>
            <FontAwesome6 name="paper-plane" size={16} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default BriefDetailScreen;

