export type ParkingSlot = {
  id: string;
  status: 'Free' | 'Occupied';
  occupiedSince?: string;
};
