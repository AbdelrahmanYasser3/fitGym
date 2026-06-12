export interface User {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  avatar: string;
  membershipStatus: 'active' | 'expired' | 'none';
  membershipProgress: number;
  membershipEndDate: string;
  isAdmin: boolean;
  location?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}
