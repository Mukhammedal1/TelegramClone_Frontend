export interface User {
  id: number;
  name: string;
  phone_number: string;
  email: string;
  image: string | null;
}

export interface UpdateInterface {
  id: string;
  data: any;
}

export interface Chat {
  id: number;
  sender: number;
  receiver: number;
}

export interface Message {
  id: number;
  sender: { id: number };
  chat: { id: number };
  content: string;
  is_read: boolean;
  createdAt: string;
}

export interface SignInData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  username: string;
  email: string;
  password: string;
  image: File | null;
}
