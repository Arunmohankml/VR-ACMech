export interface AmcPlan {
  id: string;
  name: string;
  price: string;
  numericPrice: string;
  period: string;
  summary: string;
  popular?: boolean;
  features: string[];
}

export const AMC_PLANS: AmcPlan[] = [
  {
    id: 'basic-amc',
    name: 'Basic AMC',
    price: 'Rs. 1,599',
    numericPrice: '1599',
    period: 'per AC / year',
    summary: 'Essential annual care for lightly used home ACs.',
    features: ['2 Services per year', 'Basic inspection', 'Priority support'],
  },
  {
    id: 'standard-amc',
    name: 'Standard AMC',
    price: 'Rs. 2,499',
    numericPrice: '2499',
    period: 'per AC / year',
    summary: 'Balanced year-round cooling care for regular Chennai summer use.',
    popular: true,
    features: ['3 Services per year', 'Deep cleaning', 'Priority support'],
  },
  {
    id: 'premium-amc',
    name: 'Premium AMC',
    price: 'Rs. 3,499',
    numericPrice: '3499',
    period: 'per AC / year',
    summary: 'Maximum preventive coverage for heavy daily home or office use.',
    features: [
      '4 Services per year',
      'Deep cleaning',
      'Priority support',
      'Additional inspection',
    ],
  },
];
