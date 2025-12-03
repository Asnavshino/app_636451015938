

import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Modal, Alert, KeyboardAvoidingView, Platform, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

interface NewsData {
  number: string;
  title: string;
  summary: string;
  sourceUrl: string;
  department: string;
  credibility: number;
  impactFactor: number;
  weight: number;
}

const DeepDiscussScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const scrollViewRef = useRef<ScrollView>(null);
  const textInputRef = useRef<TextInput>(null);

  // 状态管理
  const [isMenuModalVisible, setIsMenuModalVisible] = useState(false);
  const [isFormulaModalVisible, setIsFormulaModalVisible] = useState(false);
  const [discussionInputText, setDiscussionInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // 模拟新闻数据
  const newsData: NewsData = {
    number: '02',
    title: '央行降准0.5个百分点，释放流动性约1万亿元',
    summary: '中国人民银行决定于2024年1月15日下调金融机构存款准备金率0.5个百分点（不含已执行5%存款准备金率的金融机构）。此次降准为全面降准，除已执行5%存款准备金率的部分金融机构外，对其他金融机构普遍下调存款准备金率0.5个百分点。此次降准将释放长期资金约1万亿元，主要用于支持实体经济发展，特别是小微企业、民营企业和制造业等重点领域和薄弱环节。央行表示，此举有助于保持银行体系流动性合理充裕，推动综合融资成本稳中有降。',
    sourceUrl: 'https://www.caixin.com/2024-01-15/102000000.html',
    department: '中国人民银行',
    credibility: 92,
    impactFactor: 7.8,
    weight: 0.85,
  };

  // 事件处理函数
  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  const handleMenuPress = () => {
    setIsMenuModalVisible(true);
  };

  const handleCloseMenu = () => {
    setIsMenuModalVisible(false);
  };

  const handleAddNotePress = () => {
    setIsMenuModalVisible(false);
    Alert.alert('添加笔记', '笔记功能开发中...');
  };

  const handleForumPress = () => {
    setIsMenuModalVisible(false);
    router.push('/p-forum');
  };

  const handleOriginalArticlePress = () => {
    Alert.alert('查看原文', `将打开链接: ${newsData.sourceUrl}`);
  };

  const handleSendPress = async () => {
    if (discussionInputText.trim()) {
      setIsLoading(true);
      try {
        // 模拟AI回复
        await new Promise(resolve => setTimeout(resolve, 1000));
        Alert.alert('AI回复', `感谢您的问题："${discussionInputText}"\n\n这是一个很好的问题。从当前的政策环境来看，降准政策确实会对市场产生多方面的影响。投资者需要综合考虑宏观经济环境、行业基本面等多种因素来做出投资决策。`);
        setDiscussionInputText('');
        textInputRef.current?.blur();
      } catch (error) {
        Alert.alert('错误', '发送失败，请重试');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleFormulaPress = () => {
    setIsFormulaModalVisible(true);
  };

  const handleCloseFormula = () => {
    setIsFormulaModalVisible(false);
  };

  const handleForumLinkPress = (platform: string) => {
    Alert.alert('打开论坛', `将打开${platform}论坛`);
  };

  const renderCredibilityBar = () => {
    const credibility = newsData.credibility;
    return (
      <View style={styles.credibilityBarContainer}>
        <View style={styles.credibilityBarBackground}>
          <View 
            style={[
              styles.credibilityBarFill, 
              { width: `${credibility}%` }
            ]} 
          />
        </View>
      </View>
    );
  };

  const renderSentimentTag = (sentiment: string, percentage: number, platform: string) => {
    let sentimentStyle = styles.sentimentNeutral;
    if (sentiment === '正面') {
      sentimentStyle = styles.sentimentPositive;
    } else if (sentiment === '负面') {
      sentimentStyle = styles.sentimentNegative;
    }

    return (
      <View style={styles.sentimentItem}>
        <View style={[styles.sentimentTag, sentimentStyle]}>
          <Text style={styles.sentimentText}>{sentiment} ({percentage}%)</Text>
        </View>
        <Text style={styles.sentimentPlatform}>{platform}</Text>
      </View>
    );
  };

  const renderScenarioCard = (
    type: 'positive' | 'neutral' | 'negative', 
    title: string, 
    description: string
  ) => {
    let cardStyle = styles.scenarioNeutralCard;
    let iconStyle = styles.scenarioNeutralIcon;
    let titleStyle = styles.scenarioNeutralTitle;
    let descriptionStyle = styles.scenarioNeutralDescription;

    if (type === 'positive') {
      cardStyle = styles.scenarioPositiveCard;
      iconStyle = styles.scenarioPositiveIcon;
      titleStyle = styles.scenarioPositiveTitle;
      descriptionStyle = styles.scenarioPositiveDescription;
    } else if (type === 'negative') {
      cardStyle = styles.scenarioNegativeCard;
      iconStyle = styles.scenarioNegativeIcon;
      titleStyle = styles.scenarioNegativeTitle;
      descriptionStyle = styles.scenarioNegativeDescription;
    }

    return (
      <View style={cardStyle}>
        <View style={styles.scenarioHeader}>
          <FontAwesome6 
            name={type === 'positive' ? 'arrow-up' : type === 'negative' ? 'arrow-down' : 'minus'} 
            style={iconStyle} 
          />
          <Text style={titleStyle}>{title}</Text>
        </View>
        <Text style={descriptionStyle}>{description}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* 顶部导航栏 */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerButton} onPress={handleBackPress}>
            <FontAwesome6 name="arrow-left" style={styles.headerIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>深度讨论</Text>
          <TouchableOpacity style={styles.headerButton} onPress={handleMenuPress}>
            <FontAwesome6 name="ellipsis-vertical" style={styles.headerIcon} />
          </TouchableOpacity>
        </View>

        {/* 主要内容区域 */}
        <ScrollView 
          ref={scrollViewRef}
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 新闻标题和基本信息 */}
          <View style={styles.newsHeaderCard}>
            <View style={styles.newsHeaderTop}>
              <Text style={styles.newsNumber}>{newsData.number}</Text>
              <View style={styles.newsInfo}>
                <Text style={styles.newsTitle}>{newsData.title}</Text>
                <View style={styles.newsMeta}>
                  <View style={styles.newsMetaItem}>
                    <FontAwesome6 name="calendar" style={styles.newsMetaIcon} />
                    <Text style={styles.newsMetaText}>2024年1月15日</Text>
                  </View>
                  <View style={styles.newsMetaItem}>
                    <FontAwesome6 name="clock" style={styles.newsMetaIcon} />
                    <Text style={styles.newsMetaText}>09:30</Text>
                  </View>
                  <View style={styles.newsMetaItem}>
                    <FontAwesome6 name="tag" style={styles.newsMetaIcon} />
                    <Text style={styles.newsMetaText}>财经</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* 可信度分析 */}
            <View style={styles.credibilitySection}>
              <View style={styles.credibilityHeader}>
                <Text style={styles.credibilityLabel}>可信度</Text>
                <Text style={styles.credibilityScore}>{newsData.credibility}%</Text>
              </View>
              {renderCredibilityBar()}
              <View style={styles.credibilityFactors}>
                <View style={styles.credibilityFactorColumn}>
                  <Text style={styles.credibilityFactorLabel}>可信因素:</Text>
                  <Text style={styles.credibleFactor}>• 央行官方发布</Text>
                  <Text style={styles.credibleFactor}>• 多方信源验证</Text>
                  <Text style={styles.credibleFactor}>• 数据透明公开</Text>
                </View>
                <View style={styles.credibilityFactorColumn}>
                  <Text style={styles.credibilityFactorLabel}>不可信因素:</Text>
                  <Text style={styles.nonCredibleFactor}>• 无</Text>
                </View>
              </View>
            </View>
          </View>

          {/* 新闻内容摘要 */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <FontAwesome6 name="file-lines" style={styles.sectionIcon} />
              <Text style={styles.sectionTitle}>新闻摘要</Text>
            </View>
            <Text style={styles.sectionContent}>{newsData.summary}</Text>
          </View>

          {/* 深度分析 */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <FontAwesome6 name="magnifying-glass" style={styles.sectionIcon} />
              <Text style={styles.sectionTitle}>深度分析</Text>
            </View>
            <Text style={styles.sectionContent}>
              此次降准是央行在当前经济环境下采取的重要货币政策工具。从宏观经济角度看，降准释放的流动性将有效改善市场资金面，降低企业融资成本，促进经济稳定增长。
            </Text>
            <Text style={styles.sectionContent}>
              从政策意图分析，央行此举主要有以下几个目的：首先，支持实体经济发展，特别是缓解小微企业融资难、融资贵问题；其次，配合积极的财政政策，形成政策合力；再次，为经济结构调整和转型升级提供资金支持。
            </Text>
            <Text style={styles.sectionContent}>
              从市场影响来看，降准将对股票市场、债券市场和房地产市场产生积极影响。预计银行股、地产股等受益板块将有较好表现，债券收益率可能有所下行，房地产市场资金压力将得到一定缓解。
            </Text>
          </View>

          {/* 发布部门信息 */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <FontAwesome6 name="building" style={styles.sectionIcon} />
              <Text style={styles.sectionTitle}>发布部门信息</Text>
            </View>
            <View style={styles.departmentInfo}>
              <View style={styles.departmentHeader}>
                <View style={styles.departmentIcon}>
                  <FontAwesome6 name="landmark" style={styles.departmentIconImage} />
                </View>
                <View style={styles.departmentDetails}>
                  <Text style={styles.departmentName}>中国人民银行</Text>
                  <Text style={styles.departmentType}>中央银行</Text>
                </View>
              </View>
              <View style={styles.departmentResponsibilities}>
                <Text style={styles.departmentResponsibilitiesTitle}>部门职责</Text>
                <Text style={styles.departmentResponsibilitiesText}>
                  制定和执行货币政策，维护金融稳定，提供金融服务，管理人民币流通，监督管理银行间同业拆借市场和银行间债券市场等。
                </Text>
              </View>
            </View>
          </View>

          {/* 行业影响分析 */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <FontAwesome6 name="chart-line" style={styles.sectionIcon} />
              <Text style={styles.sectionTitle}>行业影响分析</Text>
            </View>
            <View style={styles.industryImpactGrid}>
              <View style={styles.industryImpactItem}>
                <Text style={styles.industryImpactLevel}>高</Text>
                <Text style={styles.industryImpactName}>银行业</Text>
              </View>
              <View style={[styles.industryImpactItem, styles.industryImpactItemYellow]}>
                <Text style={[styles.industryImpactLevel, styles.industryImpactLevelYellow]}>中</Text>
                <Text style={styles.industryImpactName}>房地产业</Text>
              </View>
              <View style={[styles.industryImpactItem, styles.industryImpactItemBlue]}>
                <Text style={[styles.industryImpactLevel, styles.industryImpactLevelBlue]}>中</Text>
                <Text style={styles.industryImpactName}>制造业</Text>
              </View>
            </View>
            <View style={styles.industryImpactDetails}>
              <Text style={styles.industryImpactDetailsTitle}>影响详情</Text>
              <Text style={styles.industryImpactDetailItem}>• 银行业：资金成本下降，盈利能力提升</Text>
              <Text style={styles.industryImpactDetailItem}>• 房地产业：融资环境改善，缓解资金压力</Text>
              <Text style={styles.industryImpactDetailItem}>• 制造业：融资成本降低，促进投资扩张</Text>
              <Text style={styles.industryImpactDetailItem}>• 小微企业：获得更多信贷支持</Text>
            </View>
          </View>

          {/* 影响因子 */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <FontAwesome6 name="calculator" style={styles.sectionIcon} />
              <Text style={styles.sectionTitle}>影响因子</Text>
            </View>
            <View style={styles.impactFactorGrid}>
              <View style={styles.impactFactorItem}>
                <Text style={styles.impactFactorValue}>{newsData.impactFactor}</Text>
                <Text style={styles.impactFactorLabel}>影响因子</Text>
              </View>
              <View style={styles.impactFactorItem}>
                <Text style={styles.impactFactorValue}>{newsData.weight}</Text>
                <Text style={styles.impactFactorLabel}>权重值</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.formulaButton} onPress={handleFormulaPress}>
              <FontAwesome6 name="code" style={styles.formulaButtonIcon} />
              <Text style={styles.formulaButtonText}>查看影响因子计算公式</Text>
            </TouchableOpacity>
          </View>

          {/* 市场情绪 */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <FontAwesome6 name="heart" style={styles.sectionIcon} />
              <Text style={styles.sectionTitle}>市场情绪</Text>
            </View>
            <View style={styles.marketSentimentGrid}>
              {renderSentimentTag('正面', 65, '雪球')}
              {renderSentimentTag('正面', 58, '微博')}
              {renderSentimentTag('中性', 45, 'Reddit')}
            </View>
            <View style={styles.marketSentimentDetails}>
              <Text style={styles.marketSentimentDetailsTitle}>热门观点摘要</Text>
              <View style={styles.marketSentimentOpinion}>
                <View style={styles.marketSentimentOpinionBorder} />
                <View style={styles.marketSentimentOpinionContent}>
                  <Text style={styles.marketSentimentOpinionText}>
                    "降准释放的资金将有效改善市场流动性，对银行股是重大利好。"
                  </Text>
                  <Text style={styles.marketSentimentOpinionSource}>— 雪球用户</Text>
                </View>
              </View>
              <View style={styles.marketSentimentOpinion}>
                <View style={[styles.marketSentimentOpinionBorder, styles.marketSentimentOpinionBorderBlue]} />
                <View style={styles.marketSentimentOpinionContent}>
                  <Text style={styles.marketSentimentOpinionText}>
                    "期待后续更多稳增长政策出台，提振市场信心。"
                  </Text>
                  <Text style={styles.marketSentimentOpinionSource}>— 微博用户</Text>
                </View>
              </View>
            </View>
          </View>

          {/* 情景分析 */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <FontAwesome6 name="lightbulb" style={styles.sectionIcon} />
              <Text style={styles.sectionTitle}>情景分析</Text>
            </View>
            {renderScenarioCard(
              'positive',
              '乐观情景',
              '降准效果显著，企业融资成本大幅下降，投资意愿增强，经济增速回升至5%以上。'
            )}
            {renderScenarioCard(
              'neutral',
              '基准情景',
              '降准对经济有一定提振作用，企业融资环境改善，经济保持稳定增长。'
            )}
            {renderScenarioCard(
              'negative',
              '悲观情景',
              '企业信心不足，资金滞留银行体系，降准效果不及预期，经济增速继续放缓。'
            )}
          </View>

          {/* 相关论坛 */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <FontAwesome6 name="comments" style={styles.sectionIcon} />
              <Text style={styles.sectionTitle}>相关论坛讨论</Text>
            </View>
            <TouchableOpacity 
              style={styles.forumLink} 
              onPress={() => handleForumLinkPress('雪球')}
            >
              <View style={styles.forumLinkContent}>
                <View style={styles.forumLinkLeft}>
                  <View style={[styles.forumLinkIcon, styles.forumLinkIconRed]}>
                    <FontAwesome6 name="snowflake" style={styles.forumLinkIconImage} />
                  </View>
                  <View style={styles.forumLinkInfo}>
                    <Text style={styles.forumLinkName}>雪球</Text>
                    <Text style={styles.forumLinkTopic}>央行降准对银行股影响分析</Text>
                  </View>
                </View>
                <FontAwesome6 name="external-link" style={styles.forumLinkExternalIcon} />
              </View>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.forumLink} 
              onPress={() => handleForumLinkPress('微博')}
            >
              <View style={styles.forumLinkContent}>
                <View style={styles.forumLinkLeft}>
                  <View style={[styles.forumLinkIcon, styles.forumLinkIconBlue]}>
                    <FontAwesome6 name="weibo" style={styles.forumLinkIconImage} />
                  </View>
                  <View style={styles.forumLinkInfo}>
                    <Text style={styles.forumLinkName}>微博</Text>
                    <Text style={styles.forumLinkTopic}>#央行降准# 话题讨论</Text>
                  </View>
                </View>
                <FontAwesome6 name="external-link" style={styles.forumLinkExternalIcon} />
              </View>
            </TouchableOpacity>
          </View>

          {/* 底部间距 */}
          <View style={styles.bottomSpacing} />
        </ScrollView>

        {/* 查看原文按钮 */}
        <View style={styles.originalArticleButtonContainer}>
          <TouchableOpacity 
            style={styles.originalArticleButton} 
            onPress={handleOriginalArticlePress}
          >
            <FontAwesome6 name="external-link" style={styles.originalArticleButtonIcon} />
            <Text style={styles.originalArticleButtonText}>查看原文</Text>
          </TouchableOpacity>
        </View>

        {/* 底部输入框 */}
        <View style={styles.bottomInputContainer}>
          <View style={styles.bottomInputWrapper}>
            <TextInput
              ref={textInputRef}
              style={styles.bottomInput}
              placeholder="输入您的问题进行追问..."
              placeholderTextColor="#9CA3AF"
              value={discussionInputText}
              onChangeText={setDiscussionInputText}
              multiline
              onSubmitEditing={handleSendPress}
              returnKeyType="send"
            />
            <TouchableOpacity 
              style={styles.sendButton} 
              onPress={handleSendPress}
              disabled={isLoading}
            >
              <FontAwesome6 
                name="paper-plane" 
                style={[styles.sendButtonIcon, isLoading && styles.sendButtonIconDisabled]} 
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* 菜单弹窗 */}
        <Modal
          visible={isMenuModalVisible}
          transparent
          animationType="slide"
          onRequestClose={handleCloseMenu}
        >
          <TouchableOpacity 
            style={styles.modalOverlay} 
            activeOpacity={1} 
            onPress={handleCloseMenu}
          >
            <View style={styles.menuModal}>
              <View style={styles.menuModalHandle} />
              <TouchableOpacity style={styles.menuModalItem} onPress={handleAddNotePress}>
                <FontAwesome6 name="note-sticky" style={styles.menuModalItemIcon} />
                <Text style={styles.menuModalItemText}>添加笔记</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.menuModalItem} onPress={handleForumPress}>
                <FontAwesome6 name="comments" style={styles.menuModalItemIcon} />
                <Text style={styles.menuModalItemText}>论坛</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.menuModalItem} onPress={handleCloseMenu}>
                <FontAwesome6 name="xmark" style={styles.menuModalItemIconCancel} />
                <Text style={styles.menuModalItemTextCancel}>取消</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>

        {/* 公式详情弹窗 */}
        <Modal
          visible={isFormulaModalVisible}
          transparent
          animationType="slide"
          onRequestClose={handleCloseFormula}
        >
          <TouchableOpacity 
            style={styles.modalOverlay} 
            activeOpacity={1} 
            onPress={handleCloseFormula}
          >
            <View style={styles.formulaModal}>
              <View style={styles.formulaModalHandle} />
              <Text style={styles.formulaModalTitle}>影响因子计算公式</Text>
              <View style={styles.formulaModalContent}>
                <View style={styles.formulaModalFormula}>
                  <Text style={styles.formulaModalFormulaTitle}>公式版本：v2.1</Text>
                  <Text style={styles.formulaModalFormulaText}>
                    Impact = (PolicyStrength × 0.4) + (MarketReaction × 0.3) + (EconomicContext × 0.3)
                  </Text>
                </View>
                <View style={styles.formulaModalParameters}>
                  <Text style={styles.formulaModalParametersTitle}>参数说明：</Text>
                  <Text style={styles.formulaModalParameterItem}>• PolicyStrength: 政策力度 (0-10)</Text>
                  <Text style={styles.formulaModalParameterItem}>• MarketReaction: 市场反应 (0-10)</Text>
                  <Text style={styles.formulaModalParameterItem}>• EconomicContext: 经济背景 (0-10)</Text>
                </View>
                <TouchableOpacity style={styles.formulaModalCloseButton} onPress={handleCloseFormula}>
                  <Text style={styles.formulaModalCloseButtonText}>关闭</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        </Modal>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default DeepDiscussScreen;

