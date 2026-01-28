import type { Request, Response } from "express";
import { UserService } from "../../domain/services/user.service";

const userService = new UserService();

export const createUser = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email } = req.body;
    const user = await userService.createUser(firstName, lastName, email);
    res.status(201).json(user);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getUser = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const user = await userService.getUserById(parseInt(id));
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json(users);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const { firstName, lastName, email } = req.body;
    const user = await userService.updateUser(parseInt(id), firstName, lastName, email);
    res.status(200).json(user);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    await userService.deleteUser(parseInt(id));
    res.status(204).json({ message: "User deleted successfully" });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
