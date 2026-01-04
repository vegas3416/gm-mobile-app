export type VehicleStatus = {
  fuelLevel?: number; // %
  batteryLevel?: number; // EVs
  rangeMiles: number;
};

export type Vehicle = {
  id: string;
  name: string;
  model: string;
  imageUrl?: string;
  status: VehicleStatus;
};
