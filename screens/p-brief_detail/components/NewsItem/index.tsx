

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';

interface NewsItemData {
  id: string;
  title: string;
  content: string;
  credibility: number;
  credibilityText: string;
  source: string;
  sourceUrl: string;
}

interface NewsItemProps {
  newsItem: NewsItemData;
  onDiscussPress: (newsId: string) => void;
  onSourceLinkPress: (url: string) => void;
}

const NewsItem: React.FC<NewsItemProps> = ({
  newsItem,
  onDiscussPress,
  onSourceLinkPress,
}) => {
  const handleDiscussPress = () => {
    onDiscussPress(newsItem.id);
  };

  const handleSourceLinkPress = () => {
    onSourceLinkPress(newsItem.sourceUrl);
  };

  const getCredibilityColor = (credibility: number) => {
    if (credibility >= 90) return '#10B981';
    if (credibility >= 70) return '#F59E0B';
    return '#EF4444';
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentWrapper}>
        <Text style={styles.newsId}>{newsItem.id}</Text>
        <View style={styles.textContent}>
          <Text style={styles.title}>{newsItem.title}</Text>
          <Text style={styles.content}>{newsItem.content}</Text>
          
          {/* 可信度进度条 */}
          <View style={styles.credibilityContainer}>
            <View style={styles.credibilityHeader}>
              <Text style={styles.credibilityLabel}>可信度</Text>
              <Text style={styles.credibilityValue}>{newsItem.credibility}%</Text>
            </View>
            <View style={styles.progressBarContainer}>
              <View
                style={[
                  styles.progressBar,
                  {
                    width: `${newsItem.credibility}%`,
                    backgroundColor: getCredibilityColor(newsItem.credibility),
                  },
                ]}
              />
            </View>
            <Text style={styles.credibilityText}>{newsItem.credibilityText}</Text>
          </View>

          {/* 底部信息 */}
          <View style={styles.bottomInfo}>
            <TouchableOpacity onPress={handleSourceLinkPress}>
              <Text style={styles.sourceLink}>来源：{newsItem.source}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.discussButton} onPress={handleDiscussPress}>
              <Text style={styles.discussButtonText}>回复该编号可深入讨论此条</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default NewsItem;

