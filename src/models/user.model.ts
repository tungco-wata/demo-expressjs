export interface User {
  id: string;
  name: string;
  email: string;
  address: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserDto {
  name: string;
  email: string;
  address: string;
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
  address?: string;
}
