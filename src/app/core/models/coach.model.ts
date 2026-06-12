export interface Coach {
  id: number;
  name: string;
  image: string;
  specialization: string;
  experience: number;
  bio: string;
  rating: number;
  clients: number;
  certifications: string[];
  availability: string;
  monthlyPrice: number;
  phone?: string;
  email?: string;
}
