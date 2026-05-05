import { prisma } from "@/lib/prisma";
import { User } from "../../generated/prisma/client";
import { BaseRepository } from "./base.repositories";

export class UserRepository extends BaseRepository<User, any> {
  constructor() {
    super(prisma.user);
  }
}

export const userRepository = new UserRepository();
