import { Trip, TransportMode } from '@/types/trip';

// Emission factors in kg CO2 per km
const emissionFactors: Record<TransportMode, number> = {
  walk: 0.0,
  bike: 0.0,
  public_transport: 0.05,
  car: 0.18, // Assuming petrol car for now
  still: 0.0,
  unknown: 0.0, // Or handle as a special case
};

const calculateCO2Emissions = (trip: Trip): number => {
  const factor = emissionFactors[trip.mode];
  if (factor === undefined) {
    console.warn(`No emission factor found for mode: ${trip.mode}`);
    return 0;
  }
  const emissions = trip.distance * factor;
  // Round to 2 decimal places
  return Math.round(emissions * 100) / 100;
};

export default {
  calculateCO2Emissions,
};
