import { Vehicle } from '../types/vehicle';

const mockVehicles: Vehicle[] = [
  {
    id: '1',
    name: 'Carmaro',
    model: 'RS',
    status: { batteryLevel: 78, rangeMiles: 210 },
    // imageUrl: 'https://...' // optional
  },
  {
    id: '2',
    name: 'Work Truck',
    model: 'E250 Van',
    status: { fuelLevel: 52, rangeMiles: 310 },
  },
  {
    id: '3',
    name: 'My Chevy2',
    model: 'Bolt EUV',
    status: { batteryLevel: 78, rangeMiles: 210 },
    // imageUrl: 'https://...' // optional
  },
  {
    id: '4',
    name: 'Work Truck2',
    model: 'Silverado 1500',
    status: { fuelLevel: 52, rangeMiles: 310 },
  },
  {
    id: '5',
    name: 'Race Car',
    model: 'Corvette',
    status: { batteryLevel: 78, rangeMiles: 210 },
    // imageUrl: 'https://...' // optional
  },
  {
    id: '6',
    name: 'Hauler',
    model: 'Silverado 3500',
    status: { fuelLevel: 52, rangeMiles: 310 },
  },
];

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchVehicles(): Promise<Vehicle[]> {
  // simulate network latency
  await sleep(650);

  // simulate occasional failure (optional; comment out if you prefer)
  // if (Math.random() < 0.1) throw new Error('Failed to load vehicles');

  return mockVehicles;
}
