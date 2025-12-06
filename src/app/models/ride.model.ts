export type VehicleType = 'Bike' | 'Car';

export interface Ride {
  id: string;
  ownerEmployeeId: string;
  vehicleType: VehicleType;
  vehicleNo: string;
  vacantSeats: number;
  timeISO: string; // ISO string
  pickupPoint: string;
  destination: string;
  bookedBy: string[]; // employee IDs
}
