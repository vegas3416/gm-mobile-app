import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Vehicle } from '../types/vehicle';

type RootStackParamList = {
  Dashboard: undefined;
  Vehicle: { vehicle: Vehicle };
};

type VehicleScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Vehicle'>;
  route: RouteProp<RootStackParamList, 'Vehicle'>;
};

const VehicleScreen = ({ navigation, route }: VehicleScreenProps) => {
  const { vehicle } = route.params;

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      {/* Top Bar */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn} hitSlop={10}>
          <Text style={styles.backText}>‹</Text>
        </Pressable>

        <Text style={styles.headerTitle}>VEHICLE</Text>

        {/* right spacer to keep title perfectly centered */}
        <View style={styles.rightSpacer} />
      </View>

      {/* Screen Content */}
      <View style={styles.content}>
        <Text style={styles.vehicleName}>{vehicle.name}</Text>
        <Text style={styles.vehicleModel}>{vehicle.model}</Text>
        <Text style={styles.meta}>Range: {vehicle.status.rangeMiles} mi</Text>
      </View>
    </SafeAreaView>
  );
};

export default VehicleScreen;

const BLUE = '#0f5fae';

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },

  header: {
    height: 64,
    backgroundColor: BLUE,
    alignItems: 'center',
    justifyContent: 'center',
  },

  backBtn: {
    position: 'absolute',
    left: 16,
    height: 44,
    width: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },

  backText: {
    color: '#fff',
    fontSize: 28,
    lineHeight: 28,
    marginTop: -2, // visually centers the chevron
  },

  headerTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.2,
  },

  rightSpacer: {
    position: 'absolute',
    right: 16,
    height: 44,
    width: 44,
  },

  content: {
    flex: 1,
    padding: 16,
  },

  vehicleName: {
    fontSize: 20,
    fontWeight: '700',
  },
  vehicleModel: {
    marginTop: 4,
    fontSize: 14,
    opacity: 0.7,
  },
  meta: {
    marginTop: 12,
    fontSize: 14,
  },
});
