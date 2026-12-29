export interface AmcPlan {
  id: string;
  name: string;
  price: string;
  numericPrice: string;
  servicesPerYear: number;
  maxComplaints: number;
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
    servicesPerYear: 2,
    maxComplaints: 3,
    period: 'per AC / year',
    summary: 'Basic AC care with priority support and free complaint visits during the AMC period.',
    features: [
      'Basic AC inspection',
      'Cooling performance check',
      'Electrical connection inspection',
      'PCB Board Inspection and Servicing',
      'PCB Board Repair / Replacement: Customer Payable',
      'Priority customer support',
      'Free complaint visits during AMC period',
      'No additional complaint visit charge',
      'Spare parts and gas charged separately',
    ],
  },
  {
    id: 'standard-amc',
    name: 'Standard AMC',
    price: 'Rs. 2,499',
    numericPrice: '2499',
    servicesPerYear: 3,
    maxComplaints: 6,
    period: 'per AC / year',
    summary: 'Complete annual care with free complaint visits and 50% off parts & gas.',
    popular: true,
    features: [
      '3 Services per year & Deep AC cleaning',
      'Cooling performance & electrical connection check',
      'PCB Board inspection, servicing & repair/replacement',
      'Priority customer support & free complaint visits',
      'No additional complaint visit charge',
      'Eligible spare parts: 50% customer payment',
      'Gas charging: 50% customer payment',
      'Compressor replacement: Full payment',
    ],
  },
  {
    id: 'premium-amc',
    name: 'Premium AMC',
    price: 'Rs. 3,999',
    numericPrice: '3999',
    servicesPerYear: 4,
    maxComplaints: 10,
    period: 'per AC / year',
    summary: 'Maximum protection with FREE eligible spare parts & FREE gas charging.',
    features: [
      '4 Services per year & complete performance inspection',
      'Cooling, electrical, drain pipe, indoor & outdoor check',
      'PCB Board inspection & servicing (50% on repair/replace)',
      'Priority customer support & free complaint visits',
      'No additional complaint visit charge',
      'Eligible spare parts: FREE',
      'Gas charging: FREE',
      'Compressor replacement: 50% customer payment',
    ],
  },
];
