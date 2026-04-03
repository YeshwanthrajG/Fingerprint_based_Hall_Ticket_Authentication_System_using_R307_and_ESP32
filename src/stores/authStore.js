import { create } from "zustand";
import {
  loginUser,
  registerStudent,
  logoutUser,
} from "../services/auth.service";

export const useAuthStore = create((set) => ({
  user: null,
  role: null,
  loading: false,

  register: async (formData) => {
    set({ loading: true });
    try {
      await registerStudent(formData);
      set({ loading: false });
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  login: async (email, password) => {
    set({ loading: true });
    try {
      const data = await loginUser(email, password);

      set({
        user: data,
        role: data.role,
        loading: false,
      });

      return data; // ✅ FIXED
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  logout: async () => {
    await logoutUser();
    set({ user: null, role: null });
  },
}));