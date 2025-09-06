export interface User {
  id: number;
  name: string;
  age: number;
}

export interface FilterRequest {
  minAge: number;
}

export interface FilterResponse {
  users: User[];
} 