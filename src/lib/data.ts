import type { ParkingSlot } from '@/lib/types';

// Let's create a more structured parking lot with levels
const levels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O'];
const slotsPerLevel = 20;
let slots: ParkingSlot[] = [];

// This function is only run once to initialize the slots
function initializeSlots() {
    if (slots.length > 0) return;

    for (const level of levels) {
        for (let i = 1; i <= slotsPerLevel; i++) {
            const isOccupied = Math.random() > 0.6;
            slots.push({
                id: `${level}-${String(i).padStart(2, '0')}`,
                status: isOccupied ? 'Occupied' : 'Free',
                occupiedSince: isOccupied
                  ? new Date(Date.now() - Math.random() * 8 * 60 * 60 * 1000).toISOString()
                  : undefined,
            });
        }
    }
}

initializeSlots();


// Simulate real-time updates
setInterval(() => {
  const slotToUpdate = slots[Math.floor(Math.random() * slots.length)];
  const isNowOccupied = slotToUpdate.status === 'Free' ? true : Math.random() > 0.8;
  
  if (isNowOccupied && slotToUpdate.status === 'Free') {
    slotToUpdate.status = 'Occupied';
    slotToUpdate.occupiedSince = new Date().toISOString();
  } else if (!isNowOccupied && slotToUpdate.status === 'Occupied') {
    slotToUpdate.status = 'Free';
    slotToUpdate.occupiedSince = undefined;
  }
}, 5000);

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
