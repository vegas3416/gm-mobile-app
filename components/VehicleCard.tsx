import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { Vehicle } from '../types/vehicle';
import StatusItem from './VehicleStatusItem';

type Props = {
  vehicle: Vehicle;
  onPress?: () => void;
};

const VehicleCard: React.FC<Props> = ({ vehicle, onPress }) => {
  const { name, model, status, imageUrl } = vehicle;

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.model}>{model}</Text>
        </View>

        {imageUrl && <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="contain" />}
      </View>

      <View style={styles.divider} />

      <View style={styles.statusRow}>
        {status.fuelLevel !== undefined && (
          <StatusItem label="Fuel" value={`${status.fuelLevel}%`} />
        )}

        {status.batteryLevel !== undefined && (
          <StatusItem label="Battery" value={`${status.batteryLevel}%`} />
        )}

        <StatusItem label="Range" value={`${status.rangeMiles} mi`} />
      </View>
    </Pressable>
  );
};

export default VehicleCard;

const styles = StyleSheet.create({
  card: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    // shadow
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  pressed: {
    opacity: 0.9,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
  },
  model: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  image: {
    width: 80,
    height: 50,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 12,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statusItem: {
    alignItems: 'center',
    flex: 1,
  },
  statusValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  statusLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
});
