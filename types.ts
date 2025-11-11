export interface Customer {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  city: string;
  address: string;
  comments: string;
  agreements: string;
}

export interface Meeting {
  id: string;
  customerId: string;
  title: string;
  notes: string;
  startTime: string; // ISO date string
  endTime: string;   // ISO date string
  createdBy: string;
  report?: string;
  color?: string;
}
