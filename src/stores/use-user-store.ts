import { create } from "zustand";
import { User } from "@/app/users/columns";

interface UserStore {
  users: User[];
  isLoaded: boolean;
  setUsers: (users: User[]) => void;
  addUser: (user: User) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  users: [],
  isLoaded: false,
  setUsers: (users) => set({ users, isLoaded: true }), // Đánh dấu đã tải xong
  addUser: (user) => set((state) => ({ users: [user, ...state.users] })),
}));
