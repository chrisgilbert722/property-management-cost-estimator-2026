import { ManagementResult } from '../logic/managementCalculations';

interface BreakdownTableProps {
    result: ManagementResult;
}

export default function BreakdownTable({ result }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Category</th>
                        <th>Low Estimate</th>
                        <th>High Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Base Management Fee</td>
                        <td>{formatCurrency(result.baseLow)}</td>
                        <td>{formatCurrency(result.baseHigh)}</td>
                    </tr>
                    {(result.servicesLow > 0 || result.servicesHigh > 0) && (
                        <tr>
                            <td>Service Add-Ons</td>
                            <td>{formatCurrency(result.servicesLow)}</td>
                            <td>{formatCurrency(result.servicesHigh)}</td>
                        </tr>
                    )}
                    {(result.leasingAmortizedLow > 0 || result.leasingAmortizedHigh > 0) && (
                        <tr>
                            <td>Leasing Fee (Monthly Amortized)</td>
                            <td>{formatCurrency(result.leasingAmortizedLow)}</td>
                            <td>{formatCurrency(result.leasingAmortizedHigh)}</td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Monthly Cost</td>
                        <td>{formatCurrency(result.totalMonthlyLow)}</td>
                        <td>{formatCurrency(result.totalMonthlyHigh)}</td>
                    </tr>
                    <tr style={{ fontWeight: 600 }}>
                        <td>Annual Management Cost</td>
                        <td>{formatCurrency(result.totalAnnualLow)}</td>
                        <td>{formatCurrency(result.totalAnnualHigh)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
