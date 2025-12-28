export type VehicleStatus = 'ready' | 'maintenance' | 'deployed' | 'critical';

export interface Vehicle {
    id: string;
    name: string;
    type: string;
    status: VehicleStatus;
    fuel: number;
    ammo: number;
    location: string;
}

export const MOCK_VEHICLES: Vehicle[] = [
    { id: 'V-ALPHA-01', name: 'Humvee M1151', type: 'Light Tactical', status: 'ready', fuel: 85, ammo: 100, location: 'Base Alpha' },
    { id: 'V-ALPHA-02', name: 'Humvee M1151', type: 'Light Tactical', status: 'ready', fuel: 92, ammo: 100, location: 'Base Alpha' },
    { id: 'V-BRAVO-04', name: 'Oshkosh L-ATV', type: 'Multipurpose', status: 'maintenance', fuel: 45, ammo: 0, location: 'Workshop B' },
    { id: 'V-CHARLI-01', name: 'Stryker ICV', type: 'Armored Carrier', status: 'deployed', fuel: 60, ammo: 80, location: 'Grid 44-X' },
    { id: 'V-DELTA-09', name: 'M1 Abrams', type: 'Main Battle Tank', status: 'critical', fuel: 12, ammo: 30, location: 'FOB X-Ray' },
    { id: 'V-ECHO-12', name: 'Humvee M1114', type: 'Light Tactical', status: 'ready', fuel: 78, ammo: 100, location: 'Base Alpha' },
];
