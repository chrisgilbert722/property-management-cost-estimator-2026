import { ManagementInput } from '../logic/managementCalculations';

interface InputCardProps {
    values: ManagementInput;
    onChange: (values: ManagementInput) => void;
}

export default function InputCard({ values, onChange }: InputCardProps) {
    const update = (field: keyof ManagementInput, value: string | number | boolean) => {
        onChange({ ...values, [field]: value });
    };

    return (
        <div className="card">
            <div className="form-group">
                <label htmlFor="propertyType">Property Type</label>
                <select
                    id="propertyType"
                    value={values.propertyType}
                    onChange={(e) => {
                        const type = e.target.value;
                        let units = 1;
                        if (type === 'smallMulti') units = 3;
                        if (type === 'largeMulti') units = 8;
                        onChange({ ...values, propertyType: type as ManagementInput['propertyType'], unitCount: units });
                    }}
                >
                    <option value="single">Single-Family Home</option>
                    <option value="smallMulti">Small Multifamily (2–4 units)</option>
                    <option value="largeMulti">Large Multifamily (5+ units)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="unitCount">Number of Units</label>
                <input
                    id="unitCount"
                    type="number"
                    min="1"
                    max="100"
                    value={values.unitCount}
                    onChange={(e) => update('unitCount', Number(e.target.value))}
                />
            </div>

            <div className="form-group">
                <label htmlFor="monthlyRent">Monthly Rent (per unit)</label>
                <input
                    id="monthlyRent"
                    type="number"
                    min="500"
                    max="10000"
                    step="50"
                    value={values.monthlyRent}
                    onChange={(e) => update('monthlyRent', Number(e.target.value))}
                />
            </div>

            <div className="form-group">
                <label htmlFor="feeStructure">Management Fee Structure</label>
                <select
                    id="feeStructure"
                    value={values.feeStructure}
                    onChange={(e) => update('feeStructure', e.target.value)}
                >
                    <option value="percentage">Percentage of Rent (8–12%)</option>
                    <option value="flat">Flat Monthly Fee ($75–200/unit)</option>
                </select>
            </div>

            <div className="form-group">
                <label>Services Included</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontWeight: 'normal', cursor: 'pointer' }}>
                        <input
                            type="checkbox"
                            checked={values.maintenanceCoord}
                            onChange={(e) => update('maintenanceCoord', e.target.checked)}
                            style={{ width: 'auto' }}
                        />
                        Maintenance Coordination (+$25–75)
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontWeight: 'normal', cursor: 'pointer' }}>
                        <input
                            type="checkbox"
                            checked={values.tenantScreening}
                            onChange={(e) => update('tenantScreening', e.target.checked)}
                            style={{ width: 'auto' }}
                        />
                        Tenant Screening (+$15–40)
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontWeight: 'normal', cursor: 'pointer' }}>
                        <input
                            type="checkbox"
                            checked={values.evictionHandling}
                            onChange={(e) => update('evictionHandling', e.target.checked)}
                            style={{ width: 'auto' }}
                        />
                        Eviction Handling (+$25–75)
                    </label>
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="leasingFee">Leasing Fee (New Tenant Placement)</label>
                <select
                    id="leasingFee"
                    value={values.leasingFee}
                    onChange={(e) => update('leasingFee', e.target.value)}
                >
                    <option value="none">None / Included in Management</option>
                    <option value="half">Half Month's Rent</option>
                    <option value="full">Full Month's Rent</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="location">Location Cost Level</label>
                <select
                    id="location"
                    value={values.location}
                    onChange={(e) => update('location', e.target.value)}
                >
                    <option value="low">Low-Cost Area</option>
                    <option value="average">Average Cost Area</option>
                    <option value="high">High-Cost Metro</option>
                </select>
            </div>
        </div>
    );
}
