export type Traveller = {
  id: string;
  name: string;
  age: number;
};

export type CheckoutForm = {
  customerName: string;
  phone: string;
  travelDate: string; // ISO yyyy-mm-dd
  travellers: Traveller[];
  coupon?: 'NEW10' | 'NEW20' | '';
  thumbprintConfirmed: boolean;
};

export type PriceBreakdown = {
  ticketTotal: number; // 1000 * travellers
  gst: number; // 18% of ticketTotal
  jacketsTotal: number; // 100 * travellers
  discount: number; // coupons
  grandTotal: number; // ticketTotal + gst + jacketsTotal - discount
};
