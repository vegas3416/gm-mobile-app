import React, { useMemo, useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type TabKey = 'myVehicle' | 'controls' | 'helpCenter';

type Row = { type: 'tabs' } | { type: 'content' };

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList<Row>);

const DashboardScreen = () => {
  // 1) Fixed summary data (placeholder for now)
  const vehicleName = '2023 GMC Yukon';
  const fuelText = 'Fuel 52%';
  const milesText = '18,204 mi';

  const { height: windowHeight } = useWindowDimensions();

  const scrollYRef = useRef<Animated.Value | null>(null);
  if (scrollYRef.current == null) {
    scrollYRef.current = new Animated.Value(0);
  }

  const IMAGE_MAX_HEIGHT = 180;

  const scrollY = useMemo(() => new Animated.Value(0), []);

  const clampedScrollY = useMemo(() => Animated.diffClamp(scrollY, 0, IMAGE_MAX_HEIGHT), [scrollY]);

  const imageHeight = clampedScrollY.interpolate({
    inputRange: [0, IMAGE_MAX_HEIGHT],
    outputRange: [IMAGE_MAX_HEIGHT, 0],
    extrapolate: 'clamp',
  });

  const imageScale = clampedScrollY.interpolate({
    inputRange: [0, IMAGE_MAX_HEIGHT],
    outputRange: [1, 0.85],
    extrapolate: 'clamp',
  });

  const imageOpacity = clampedScrollY.interpolate({
    inputRange: [0, IMAGE_MAX_HEIGHT * 0.8, IMAGE_MAX_HEIGHT],
    outputRange: [1, 0.3, 0],
    extrapolate: 'clamp',
  });

  const [tab, setTab] = useState<TabKey>('myVehicle');

  // 4) FlatList rows: first row = tabs (sticky), second row = content
  const rows: Row[] = useMemo(() => [{ type: 'tabs' }, { type: 'content' }], []);

  const headerComponent = useMemo(() => {
    return (
      <Animated.View style={[styles.vehicleImageOuter, { height: imageHeight }]}>
        <Animated.View
          style={[
            styles.vehicleImageInner,
            { opacity: imageOpacity, transform: [{ scale: imageScale }] },
          ]}
        >
          <View style={styles.vehicleImagePlaceholder} />
        </Animated.View>
      </Animated.View>
    );
  }, [imageHeight, imageOpacity, imageScale]);

  return (
    <SafeAreaView style={styles.screen}>
      {/* BLUE HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>DASHBOARD</Text>
      </View>

      {/* WHITE PANEL (everything below the header) */}
      <View style={styles.whitePanel}>
        {/* FIXED TOP ROW (does NOT scroll) */}
        <View style={styles.topRow}>
          <View style={styles.topLeft}>
            {/* Placeholder for GMC logo */}
            <View style={styles.logoPlaceholder} />

            <View>
              <Text style={styles.vehicleName}>{vehicleName}</Text>
              <View style={styles.metricsRow}>
                <Text style={styles.metric}>{fuelText}</Text>
                <Text style={styles.metricSeparator}>•</Text>
                <Text style={styles.metric}>{milesText}</Text>
              </View>
            </View>
          </View>

          {/* Avatar button (Settings later) */}
          <Pressable onPress={() => console.log('Go to Settings')} style={styles.avatarButton}>
            <View style={styles.avatarCircle} />
          </Pressable>
        </View>

        {/* MAIN SCROLLER */}
        <AnimatedFlatList
          bounces={false}
          overScrollMode="never"
          data={rows}
          keyExtractor={(item) => item.type}
          showsVerticalScrollIndicator={false}
          // Header = vehicle image (scrolls away)
          ListHeaderComponent={headerComponent}
          // Make the first ITEM (tabs) sticky.
          // Indexing: 0 = ListHeaderComponent, 1 = first item in data ("tabs")
          stickyHeaderIndices={[1]}
          renderItem={({ item }) => {
            if (item.type === 'tabs') {
              return (
                <View style={styles.stickyTabWrap}>
                  <TabBar value={tab} onChange={setTab} />
                </View>
              );
            }

            return (
              <View style={[styles.contentWrap, { minHeight: windowHeight }]}>
                {tab === 'myVehicle' && <MyVehicleView />}
                {tab === 'controls' && <ControlsView />}
                {tab === 'helpCenter' && <HelpCenterView />}
              </View>
            );
          }}
          onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
            useNativeDriver: false,
          })}
          scrollEventThrottle={16}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </SafeAreaView>
  );
};

export default DashboardScreen;

function TabBar({ value, onChange }: { value: TabKey; onChange: (next: TabKey) => void }) {
  return (
    <View style={styles.tabs}>
      <TabButton
        label="My Vehicle"
        active={value === 'myVehicle'}
        onPress={() => onChange('myVehicle')}
      />
      <TabButton
        label="Controls"
        active={value === 'controls'}
        onPress={() => onChange('controls')}
      />
      <TabButton
        label="Help Center"
        active={value === 'helpCenter'}
        onPress={() => onChange('helpCenter')}
      />
    </View>
  );
}

function TabButton({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.tabButton}>
      <Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text>
      <View style={[styles.tabUnderline, active && styles.tabUnderlineActive]} />
    </Pressable>
  );
}

/** Placeholder tab views */
function MyVehicleView() {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>My Vehicle</Text>
      <Text style={styles.sectionBody}>Vehicle status info goes here.</Text>
    </View>
  );
}

function ControlsView() {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Controls</Text>
      <Text style={styles.sectionBody}>Lock/Unlock, Start, etc.</Text>
    </View>
  );
}

function HelpCenterView() {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Help Center</Text>
      <Text style={styles.sectionBody}>FAQs, support links, etc.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0f5fae' },

  header: {
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0f5fae',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.2,
  },

  whitePanel: {
    flex: 1,
    backgroundColor: '#fff',
  },

  topRow: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoPlaceholder: {
    width: 44,
    height: 22,
    borderRadius: 3,
    backgroundColor: '#e9e9e9',
  },
  vehicleName: { fontSize: 14, fontWeight: '700', color: '#111' },
  metricsRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  metric: { fontSize: 12, color: '#666', fontWeight: '600' },
  metricSeparator: { fontSize: 12, color: '#aaa' },

  avatarButton: {
    width: 40,
    height: 40,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCircle: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: '#e9e9e9',
  },

  vehicleImageWrap: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    backgroundColor: '#fff',
  },

  // IMPORTANT: sticky headers need a solid backgroundColor
  stickyTabWrap: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    paddingTop: 10,
    paddingBottom: 6,
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8a8a8a',
  },
  tabTextActive: {
    color: '#0f5fae',
  },
  tabUnderline: {
    marginTop: 8,
    height: 2,
    width: 70,
    backgroundColor: 'transparent',
  },
  tabUnderlineActive: {
    backgroundColor: '#0f5fae',
  },

  contentWrap: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#fff',
  },

  section: {
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111',
  },
  sectionBody: {
    marginTop: 8,
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },

  listContent: {
    paddingBottom: 24,
  },

  vehicleImageOuter: {
    backgroundColor: '#fff',
    overflow: 'hidden', // IMPORTANT: clips while height shrinks
  },

  vehicleImageInner: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },

  vehicleImagePlaceholder: {
    height: 180, // same as IMAGE_MAX_HEIGHT
    borderRadius: 10,
    backgroundColor: '#f1f1f1',
  },
});
