

import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import styles from './styles';

interface DataRow {
  indicator: string;
  currentValue: string;
  change: string;
  isPositive: boolean;
}

interface DataTableProps {
  data: DataRow[];
}

const DataTable: React.FC<DataTableProps> = ({ data }) => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={styles.container}>
        {/* 表头 */}
        <View style={styles.headerRow}>
          <Text style={styles.headerCell}>指标</Text>
          <Text style={styles.headerCellRight}>当前值</Text>
          <Text style={styles.headerCellRight}>变化</Text>
        </View>

        {/* 表格内容 */}
        {data.map((row, index) => (
          <View key={index} style={styles.dataRow}>
            <Text style={styles.dataCell}>{row.indicator}</Text>
            <Text style={styles.dataCellRight}>{row.currentValue}</Text>
            <Text
              style={[
                styles.dataCellRight,
                row.isPositive ? styles.positiveChange : styles.negativeChange,
              ]}
            >
              {row.change}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default DataTable;

