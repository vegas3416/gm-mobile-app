import { StyleSheet, Text, View } from 'react-native';

type VehicleStatusItemProps = {
  label: string;
  value: string;
};

const VehicleStatusItem = ({ label, value }: VehicleStatusItemProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

export default VehicleStatusItem;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },
  label: {
    marginTop: 4,
    fontSize: 12,
    color: '#6b7280',
  },
});
