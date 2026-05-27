export interface Pet {
  id: string;
  name: string;
  type: 'dog' | 'cat';
  breed: string;
  age: string;
  gender: 'BOY' | 'GIRL';
  personality: string[];
  description: string;
  healthStatus: string;
  images: string[];
  size: '小型' | '中型' | '大型';
  shelterLocation: string;
}

export interface AdoptionApplication {
  petId: string;
  petName: string;
  name: string;
  phone: string;
  email: string;
  housing: string;
  experience: string;
  reason: string;
}
