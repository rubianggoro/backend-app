import { UserRepositoryImpl } from "../../infrastructure/repositories/userRepositoryImpl";
import { User } from "../entities/user.entities";
import type { IUserRepository } from "../repositories/user.repository";

export class UserService {
  private userRepository: IUserRepository;

  constructor() {
    this.userRepository = new UserRepositoryImpl();
  }

  async createUser(firstName: string, lastName: string, email: string): Promise<User> {
    const existingUser = await this.userRepository.findOneByEmail(email);
    if (existingUser) throw new Error("User already exists");

    const user = new User();
    user.firstName = firstName;
    user.lastName = lastName;
    user.email = email;

    return this.userRepository.save(user);
  }

  async getUserById(id: number): Promise<User | null> {
    return this.userRepository.findOneById(id);
  }

  async getAllUsers(): Promise<User[]> {
    return this.userRepository.findAll();
  }

  async updateUser(id: number, firstName: string, lastName: string, email: string): Promise<User> {
    const user = await this.userRepository.findOneById(id);
    if (!user) throw new Error("User not found");

    user.firstName = firstName;
    user.lastName = lastName;
    user.email = email;

    return this.userRepository.save(user);
  }

  async deleteUser(id: number): Promise<void> {
    const user = await this.userRepository.findOneById(id);
    if (!user) throw new Error("User not found");

    await this.userRepository.remove(user);
  }
}
