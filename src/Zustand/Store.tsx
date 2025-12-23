import { create } from "zustand";

type counterStore = {
  count: number;
  increase: () => void;
  decrease: () => void;
  reset: () => void;
  increaseAsync?: () => Promise<void>;
};

export const useCounterStore = create<counterStore>((set) => ({
  count: 0,
  increase: () => {
    set((state) => ({ count: state.count + 1 }));
  },
  decrease: () => {
    set((state) => ({ count: state.count - 1 }));
  },
  reset: () => {
    set({ count: 0 });
  },
  increaseAsync: async () => {
    await new Promise<void>((resolve) => {
      setTimeout(() => resolve, 1000);
    });
    set((state) => ({ count: state.count + 1 }));
  },
}));
