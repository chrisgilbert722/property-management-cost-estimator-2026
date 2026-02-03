export interface ManagementInput {
    propertyType: 'single' | 'smallMulti' | 'largeMulti';
    monthlyRent: number;
    unitCount: number;
    feeStructure: 'percentage' | 'flat';
    maintenanceCoord: boolean;
    tenantScreening: boolean;
    evictionHandling: boolean;
    leasingFee: 'none' | 'half' | 'full';
    location: 'low' | 'average' | 'high';
}

export interface ManagementResult {
    baseLow: number;
    baseHigh: number;
    servicesLow: number;
    servicesHigh: number;
    leasingAmortizedLow: number;
    leasingAmortizedHigh: number;
    totalMonthlyLow: number;
    totalMonthlyHigh: number;
    totalAnnualLow: number;
    totalAnnualHigh: number;
}

export const defaultValues: ManagementInput = {
    propertyType: 'single',
    monthlyRent: 1500,
    unitCount: 1,
    feeStructure: 'percentage',
    maintenanceCoord: true,
    tenantScreening: true,
    evictionHandling: false,
    leasingFee: 'half',
    location: 'average'
};

export function calculateManagementCost(input: ManagementInput): ManagementResult {
    const { monthlyRent, unitCount, feeStructure, location, leasingFee } = input;

    // Location multiplier
    const locationMultiplier: Record<string, number> = {
        low: 0.9,
        average: 1.0,
        high: 1.25
    };
    const locMult = locationMultiplier[location];

    // Base management fee calculation
    let baseLow: number;
    let baseHigh: number;

    if (feeStructure === 'percentage') {
        // 8-12% of monthly rent per unit
        baseLow = Math.round(monthlyRent * unitCount * 0.08 * locMult);
        baseHigh = Math.round(monthlyRent * unitCount * 0.12 * locMult);
    } else {
        // Flat fee: $75-200 per unit
        baseLow = Math.round(75 * unitCount * locMult);
        baseHigh = Math.round(200 * unitCount * locMult);
    }

    // Service add-ons (per property, not per unit)
    let servicesLow = 0;
    let servicesHigh = 0;

    if (input.maintenanceCoord) {
        servicesLow += 25;
        servicesHigh += 75;
    }
    if (input.tenantScreening) {
        servicesLow += 15;
        servicesHigh += 40;
    }
    if (input.evictionHandling) {
        servicesLow += 25;
        servicesHigh += 75;
    }

    // Apply location multiplier to services
    servicesLow = Math.round(servicesLow * locMult);
    servicesHigh = Math.round(servicesHigh * locMult);

    // Leasing fee amortized over 12 months (per unit)
    let leasingAmortizedLow = 0;
    let leasingAmortizedHigh = 0;

    if (leasingFee === 'half') {
        // Half month rent per unit, amortized
        leasingAmortizedLow = Math.round((monthlyRent * 0.5 * unitCount) / 12);
        leasingAmortizedHigh = Math.round((monthlyRent * 0.5 * unitCount) / 12);
    } else if (leasingFee === 'full') {
        // Full month rent per unit, amortized
        leasingAmortizedLow = Math.round((monthlyRent * unitCount) / 12);
        leasingAmortizedHigh = Math.round((monthlyRent * unitCount) / 12);
    }

    // Calculate totals
    const totalMonthlyLow = baseLow + servicesLow + leasingAmortizedLow;
    const totalMonthlyHigh = baseHigh + servicesHigh + leasingAmortizedHigh;
    const totalAnnualLow = totalMonthlyLow * 12;
    const totalAnnualHigh = totalMonthlyHigh * 12;

    return {
        baseLow,
        baseHigh,
        servicesLow,
        servicesHigh,
        leasingAmortizedLow,
        leasingAmortizedHigh,
        totalMonthlyLow,
        totalMonthlyHigh,
        totalAnnualLow,
        totalAnnualHigh
    };
}
