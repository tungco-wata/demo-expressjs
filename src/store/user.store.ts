import { v4 as uuidv4 } from 'uuid';
import { User, CreateUserDto, UpdateUserDto } from '../models/user.model';

// In-memory store — data lives only while the Node.js process is running.
// Restarting the server resets everything back to the seed data.
let users: User[] = [
  {
    id: uuidv4(),
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    address: '123 Maple Street, Springfield, IL 62701',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: uuidv4(),
    name: 'Bob Smith',
    email: 'bob.smith@example.com',
    address: '456 Oak Avenue, Portland, OR 97201',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: uuidv4(),
    name: 'Carol White',
    email: 'carol.white@example.com',
    address: '789 Pine Road, Austin, TX 78701',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: uuidv4(),
    name: 'David Lee',
    email: 'david.lee@example.com',
    address: '321 Elm Boulevard, Denver, CO 80201',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: uuidv4(),
    name: 'Eva Martinez',
    email: 'eva.martinez@example.com',
    address: '654 Cedar Lane, Miami, FL 33101',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const userStore = {
  findAll(): User[] {
    return users;
  },

  findById(id: string): User | undefined {
    return users.find((u) => u.id === id);
  },

  findByEmail(email: string): User | undefined {
    return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  },

  create(dto: CreateUserDto): User {
    const now = new Date();
    const user: User = {
      id: uuidv4(),
      name: dto.name,
      email: dto.email,
      address: dto.address,
      createdAt: now,
      updatedAt: now,
    };
    users.push(user);
    return user;
  },

  update(id: string, dto: UpdateUserDto): User | undefined {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return undefined;

    users[index] = {
      ...users[index],
      ...dto,
      updatedAt: new Date(),
    };
    return users[index];
  },

  delete(id: string): boolean {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return false;
    users.splice(index, 1);
    return true;
  },
};
