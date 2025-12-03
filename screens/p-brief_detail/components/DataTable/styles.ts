

import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    minWidth: '100%',
  },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingBottom: 12,
    marginBottom: 12,
  },
  headerCell: {
    flex: 2,
    fontSize: 14,
    fontWeight: '500',
    color: '#2D2D2D',
    paddingVertical: 4,
  },
  headerCellRight: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#2D2D2D',
    textAlign: 'right',
    paddingVertical: 4,
  },
  dataRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingVertical: 12,
  },
  dataCell: {
    flex: 2,
    fontSize: 14,
    color: '#6B7280',
    paddingVertical: 4,
  },
  dataCellRight: {
    flex: 1,
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'right',
    paddingVertical: 4,
  },
  positiveChange: {
    color: '#10B981',
  },
  negativeChange: {
    color: '#EF4444',
  },
});

