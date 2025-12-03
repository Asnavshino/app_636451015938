

import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';
import HistoryBriefingItem from './components/HistoryBriefingItem';

interface HistoryBriefing {
  id: string;
  date: string;
  title: string;
  summary: string;
  modules: string[];
  newsCount: number;
}

const HistoryScreen = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [historyData, setHistoryData] = useState<HistoryBriefing[]>([]);

  // 模拟历史简报数据
  const mockHistoryData: HistoryBriefing[] = [
    {
      id: 'briefing_2024_01_15',
      date: '2024年1月15日',
      title: '2024年1月15日全球政经简报',
      summary: '美联储维持利率不变，央行降准释放流动性，欧盟与英国达成贸易协议...',
      modules: ['当日重点', '中国要闻', '国际要闻', '深度解读', '数据一览'],
      newsCount: 8
    },
    {
      id: 'briefing_2024_01_14',
      date: '2024年1月14日',
      title: '2024年1月14日全球政经简报',
      summary: '中国CPI数据公布，美国公布重要经济指标，全球股市表现分化...',
      modules: ['当日重点', '中国要闻', '国际要闻', '深度解读', '数据一览'],
      newsCount: 6
    },
    {
      id: 'briefing_2024_01_13',
      date: '2024年1月13日',
      title: '2024年1月13日全球政经简报',
      summary: '重要政策发布，科技股领涨，国际油价波动...',
      modules: ['当日重点', '中国要闻', '国际要闻', '深度解读', '数据一览'],
      newsCount: 7
    },
    {
      id: 'briefing_2024_01_12',
      date: '2024年1月12日',
      title: '2024年1月12日全球政经简报',
      summary: '央行货币政策会议，欧盟经济数据，亚洲市场表现...',
      modules: ['当日重点', '中国要闻', '国际要闻', '深度解读', '数据一览'],
      newsCount: 5
    },
    {
      id: 'briefing_2024_01_11',
      date: '2024年1月11日',
      title: '2024年1月11日全球政经简报',
      summary: '贸易谈判进展，科技监管动态，全球供应链状况...',
      modules: ['当日重点', '中国要闻', '国际要闻', '深度解读', '数据一览'],
      newsCount: 9
    },
    {
      id: 'briefing_2024_01_10',
      date: '2024年1月10日',
      title: '2024年1月10日全球政经简报',
      summary: '重要经济数据发布，地缘政治动态，市场情绪分析...',
      modules: ['当日重点', '中国要闻', '国际要闻', '深度解读', '数据一览'],
      newsCount: 7
    },
    {
      id: 'briefing_2024_01_09',
      date: '2024年1月9日',
      title: '2024年1月9日全球政经简报',
      summary: '央行政策动向，企业财报季，国际合作进展...',
      modules: ['当日重点', '中国要闻', '国际要闻', '深度解读', '数据一览'],
      newsCount: 6
    }
  ];

  const loadHistoryData = async () => {
    try {
      // 模拟加载延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      setHistoryData(mockHistoryData);
    } catch (error) {
      console.error('加载历史数据失败:', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    loadHistoryData();
  };

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  const handleBriefingPress = (briefingId: string) => {
    router.push(`/p-brief_detail?briefing_id=${encodeURIComponent(briefingId)}`);
  };

  useEffect(() => {
    loadHistoryData();
  }, []);

  const renderHistoryItem = ({ item }: { item: HistoryBriefing }) => (
    <HistoryBriefingItem
      briefing={item}
      onPress={() => handleBriefingPress(item.id)}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyStateContainer}>
      <FontAwesome6 name="clock-rotate-left" size={48} color="#6B7280" />
      <Text style={styles.emptyStateText}>暂无历史简报</Text>
    </View>
  );

  const renderLoadingState = () => (
    <View style={styles.loadingContainer}>
      <View style={styles.loadingSpinner} />
      <Text style={styles.loadingText}>加载中...</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* 顶部导航栏 */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <FontAwesome6 name="arrow-left" size={18} color="#2D2D2D" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>历史简报</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      {/* 主要内容区域 */}
      <View style={styles.mainContent}>
        {isLoading ? (
          renderLoadingState()
        ) : (
          <FlatList
            data={historyData}
            renderItem={renderHistoryItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={handleRefresh}
                tintColor="#70533B"
                colors={['#70533B']}
              />
            }
            ListEmptyComponent={renderEmptyState}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default HistoryScreen;

