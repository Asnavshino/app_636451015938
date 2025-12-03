

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, RefreshControl, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  credibility: string;
  source: string;
}

interface AlertItem {
  id: string;
  title: string;
  count: string;
}

const HomeScreen = () => {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('finance');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const categories = [
    { id: 'finance', title: '财经' },
    { id: 'politics', title: '政治' },
    { id: 'policy', title: '政策' },
    { id: 'tech', title: '科技监管' },
    { id: 'geopolitics', title: '地缘事件' },
  ];

  const newsItems: NewsItem[] = [
    {
      id: '01',
      title: '美联储维持利率不变，市场关注后续政策走向',
      summary: '美联储在最新会议中决定维持基准利率不变，强调通胀数据仍需观察...',
      credibility: '95%',
      source: 'Bloomberg',
    },
    {
      id: '02',
      title: '央行降准0.5个百分点，释放流动性约1万亿元',
      summary: '中国人民银行决定下调存款准备金率0.5个百分点，旨在增强市场流动性...',
      credibility: '98%',
      source: '财新网',
    },
  ];

  const alertItems: AlertItem[] = [
    { id: '01', title: '美联储政策', count: '2条相关新闻' },
    { id: '02', title: '央行降准', count: '1条相关新闻' },
  ];

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // 模拟刷新数据
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  const handleGetLatestPress = async () => {
    setIsLoading(true);
    // 模拟生成简报
    setTimeout(() => {
      setIsLoading(false);
      router.push('/p-brief_detail');
    }, 1500);
  };

  const handleAiChatPress = () => {
    router.push('/p-ai_chat');
  };

  const handleSearchPress = () => {
    console.log('打开搜索功能');
    // 这里可以实现搜索功能
  };

  const handleCategoryPress = (categoryId: string) => {
    setSelectedCategory(categoryId);
    console.log('切换到板块：', categoryId);
  };

  const handleTimeFilterPress = () => {
    console.log('打开时间筛选');
  };

  const handleSourceFilterPress = () => {
    console.log('打开来源筛选');
  };

  const handleCredibilityFilterPress = () => {
    console.log('打开可信度筛选');
  };

  const handleAdvancedFilterPress = () => {
    console.log('打开高级筛选面板');
  };

  const handleViewFullBriefingPress = () => {
    router.push('/p-brief_detail');
  };

  const handleNewsItemPress = (newsId: string) => {
    router.push(`/p-deep_discuss?news_id=${newsId}`);
  };

  const handleAlertItemPress = (alertId: string) => {
    console.log('查看订阅提醒详情：', alertId);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 顶部导航栏 */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.logoContainer}>
            <FontAwesome6 name="globe" size={16} color="#FFFFFF" />
          </View>
          <Text style={styles.appTitle}>环球策讯</Text>
        </View>
        <TouchableOpacity style={styles.searchButton} onPress={handleSearchPress}>
          <FontAwesome6 name="magnifying-glass" size={18} color="#6B7280" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
        }
      >
        {/* 快捷功能区 */}
        <View style={styles.quickFunctions}>
          <TouchableOpacity
            style={[styles.functionCard, isLoading && styles.functionCardLoading]}
            onPress={handleGetLatestPress}
            disabled={isLoading}
          >
            <View style={styles.functionIconContainer}>
              <FontAwesome6 name="arrows-rotate" size={20} color="#FFFFFF" />
            </View>
            <Text style={styles.functionTitle}>获取最新</Text>
            <Text style={styles.functionSubtitle}>即时生成最新简报</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.functionCard} onPress={handleAiChatPress}>
            <View style={[styles.functionIconContainer, styles.aiIconContainer]}>
              <FontAwesome6 name="robot" size={20} color="#70533B" />
            </View>
            <Text style={styles.functionTitle}>AI问答</Text>
            <Text style={styles.functionSubtitle}>智能政经分析助手</Text>
          </TouchableOpacity>
        </View>

        {/* 新闻板块区 */}
        <View style={styles.newsCategories}>
          <Text style={styles.sectionTitle}>新闻板块</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScrollContent}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryTag,
                  selectedCategory === category.id && styles.categoryTagActive,
                ]}
                onPress={() => handleCategoryPress(category.id)}
              >
                <Text
                  style={[
                    styles.categoryTagText,
                    selectedCategory === category.id && styles.categoryTagTextActive,
                  ]}
                >
                  {category.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* 筛选工具栏 */}
        <View style={styles.filterToolbar}>
          <View style={styles.filterButtons}>
            <TouchableOpacity style={styles.filterButton} onPress={handleTimeFilterPress}>
              <FontAwesome6 name="clock" size={12} color="#6B7280" />
              <Text style={styles.filterButtonText}>24小时</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.filterButton} onPress={handleSourceFilterPress}>
              <FontAwesome6 name="newspaper" size={12} color="#6B7280" />
              <Text style={styles.filterButtonText}>全部来源</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.filterButton} onPress={handleCredibilityFilterPress}>
              <FontAwesome6 name="shield-halved" size={12} color="#6B7280" />
              <Text style={styles.filterButtonText}>可信度</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.advancedFilterButton} onPress={handleAdvancedFilterPress}>
            <FontAwesome6 name="sliders" size={16} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* 简报预览区 */}
        <View style={styles.briefingPreview}>
          <View style={styles.briefingHeader}>
            <Text style={styles.briefingTitle}>今日简报</Text>
            <Text style={styles.briefingTime}>2024年1月15日 07:30</Text>
          </View>

          <View style={styles.briefingSummary}>
            {newsItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.newsItem}
                onPress={() => handleNewsItemPress(item.id)}
              >
                <View style={styles.newsItemContent}>
                  <Text style={styles.newsItemNumber}>{item.id}</Text>
                  <View style={styles.newsItemDetails}>
                    <Text style={styles.newsItemTitle}>{item.title}</Text>
                    <Text style={styles.newsItemSummary}>{item.summary}</Text>
                    <View style={styles.newsItemFooter}>
                      <Text style={styles.newsItemCredibility}>可信度: {item.credibility}</Text>
                      <Text style={styles.newsItemSource}>{item.source}</Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.viewFullBriefingButton} onPress={handleViewFullBriefingPress}>
            <Text style={styles.viewFullBriefingText}>查看完整简报</Text>
          </TouchableOpacity>
        </View>

        {/* 订阅提醒区 */}
        <View style={styles.subscriptionAlerts}>
          <View style={styles.alertsHeader}>
            <View style={styles.alertsTitleContainer}>
              <FontAwesome6 name="bell" size={16} color="#70533B" />
              <Text style={styles.alertsTitle}>订阅提醒</Text>
            </View>
            <View style={styles.alertCount}>
              <Text style={styles.alertCountText}>3</Text>
            </View>
          </View>

          <View style={styles.alertContent}>
            {alertItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.alertItem}
                onPress={() => handleAlertItemPress(item.id)}
              >
                <FontAwesome6 name="tag" size={14} color="#70533B" />
                <View style={styles.alertItemDetails}>
                  <Text style={styles.alertItemTitle}>{item.title}</Text>
                  <Text style={styles.alertItemCount}>{item.count}</Text>
                </View>
                <FontAwesome6 name="chevron-right" size={12} color="#6B7280" />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

