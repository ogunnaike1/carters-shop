"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type State = {
  drawerOpen: boolean; menuOpen: boolean; announcementDismissed: boolean;
  openDrawer: () => void; closeDrawer: () => void;
  openMenu: () => void; closeMenu: () => void;
  dismissAnnouncement: () => void;
};
export const useUI = create<State>()(
  persist(
    (set) => ({
      drawerOpen: false, menuOpen: false, announcementDismissed: false,
      openDrawer: () => set({ drawerOpen: true }), closeDrawer: () => set({ drawerOpen: false }),
      openMenu: () => set({ menuOpen: true }), closeMenu: () => set({ menuOpen: false }),
      dismissAnnouncement: () => set({ announcementDismissed: true }),
    }),
    { name: "carters-ui", partialize: (s) => ({ announcementDismissed: s.announcementDismissed }) },
  ),
);
