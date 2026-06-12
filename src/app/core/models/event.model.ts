export interface GymEvent {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
  time: string;
  location: string;
  capacity: number;
  registered: number;
  status: 'available' | 'fully-booked';
  category: string;
  price: number;
}
