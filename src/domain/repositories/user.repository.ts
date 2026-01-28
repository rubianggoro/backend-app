import type { User } from "../entities/user.entities";

export interface IUserRepository {
  save(user: User): Promise<User>;
  findOneByEmail(email: string): Promise<User | null>;
  findOneById(id: number): Promise<User | null>;
  findAll(): Promise<User[]>;
  remove(user: User): Promise<void>;
}
