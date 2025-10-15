import type { ParkingSlot } from '@/lib/types';

// Let's create a more structured parking lot with levels
const levels = ['A', 'B', 'C'];
const slotsPerLevel = 150;
let slots: ParkingSlot[] = [];

// This function is only run once to initialize the slots
function initializeSlots() {
    if (slots.length > 0) return;

    for (const level of levels) {
        for (let i = 1; i <= slotsPerLevel; i++) {
            const isOccupied = Math.random() > 0.6;
            slots.push({
                id: `${level}-${String(i).padStart(3, '0')}`,
                status: isOccupied ? 'Occupied' : 'Free',
                occupiedSince: isOccupied
                  ? new Date(Date.now() - Math.random() * 8 * 60 * 60 * 1000).toISOString()
                  : undefined,
            });
        }
    }
}

initializeSlots();

export const getSlots = async (): Promise<ParkingSlot[]> => {
  // Simulate network latency
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Simulate potential API failure
  if (Math.random() < 0.05) {
    throw new Error('Failed to fetch parking slot data. Please try again.');
  }
  
  return JSON.parse(JSON.stringify(slots)); // Return a deep copy
};

export const getSlot = async (id: string): Promise<ParkingSlot | undefined> => {
    // Simulate network latency
    await new Promise(resolve => setTimeout(resolve, 200));
    return slots.find(slot => slot.id === id);
}
