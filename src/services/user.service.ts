import { userRepository } from "@/repositories/user.repositories";
import bcrypt from "bcryptjs";

export class UserService {
  async register(data: any) {
    const existingUser = await userRepository.findUnique("email", data.email);
    if (existingUser) {
      throw new Error("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Tạo avatar ngẫu nhiên từ tên người dùng nếu không truyền lên
    const avatar = data.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(data.fullName)}&background=random`;

    const newUser = await userRepository.create({
      ...data,
      password: hashedPassword,
      status: "ACTIVE",
      avatar: avatar,
    });

    const { password, ...result } = newUser;
    return result;
  }

  async getUserByEmail(email: string) {
    return await userRepository.findUnique("email", email);
  }
}

export const userService = new UserService();
