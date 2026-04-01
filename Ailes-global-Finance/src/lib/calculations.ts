export function calculateMonthlyIsa(grossAnnualSalary: number, isaPercentage: number) {
  return (grossAnnualSalary * (isaPercentage / 100)) / 12;
}

export function calculateTotalRepayment(monthlyPayment: number, years: number) {
  return monthlyPayment * 12 * years;
}

export function calculateProjectedMargin(totalRepayment: number, riskPct = 20, opsPct = 15, processingPct = 2.5) {
  const costs = totalRepayment * ((riskPct + opsPct + processingPct) / 100);
  return {
    costs,
    profit: totalRepayment - costs,
    marginPct: ((totalRepayment - costs) / totalRepayment) * 100,
  };
}
