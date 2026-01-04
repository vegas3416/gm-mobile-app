import { View, StyleSheet } from 'react-native';

const MAX_DOTS = 4;

interface DotIndicatorProps {
  count: number;
  activeIndex: number;
}

const DotIndicator = ({ count, activeIndex }: DotIndicatorProps) => {
  const getVisibleDotIndices = () => {
    if (count <= MAX_DOTS) {
      return Array.from({ length: count }, (_, i) => i);
    }

    const half = Math.floor(MAX_DOTS / 2);

    let start = activeIndex - half;
    let end = start + MAX_DOTS;

    if (start < 0) {
      start = 0;
      end = MAX_DOTS;
    }

    if (end > count) {
      end = count;
      start = end - MAX_DOTS;
    }

    return Array.from({ length: MAX_DOTS }, (_, i) => start + i);
  };

  const visibleDots = getVisibleDotIndices();

  return (
    <View style={styles.dotsRow}>
      {visibleDots.map((index) => (
        <View key={index} style={[styles.dot, index === activeIndex && styles.dotActive]} />
      ))}
    </View>
  );
};

export default DotIndicator;

const styles = StyleSheet.create({
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
  },
  dotActive: {
    backgroundColor: '#000',
  },
});
