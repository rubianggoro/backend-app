import { User } from "../../domain/entities/user.entities";
import type { IUserRepository } from "../../domain/repositories/user.repository";
import { AppDataSource } from "../database/data-source";

export class UserRepositoryImpl implements IUserRepository {
  private userRepository = AppDataSource.getRepository(User);

  async save(user: User): Promise<User> {
    return this.userRepository.save(user);
  }

  async findOneByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOneBy({ email });
  }

  async findOneById(id: number): Promise<User | null> {
    return this.userRepository.findOneBy({ id });
  }

  async findAll(): Promise<User[]> {
    return this.userRepository.find();
  }

  async remove(user: User): Promise<void> {
    await this.userRepository.remove(user);
  }
}
