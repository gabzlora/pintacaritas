import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AreaId, EventType, PackageId, TimeWindow } from "@/lib/catalog";

export type BookingRequest = {
  id: string;
  createdAt: string;
  date: string;
  timeWindow: TimeWindow;
  eventType: EventType;
  area: AreaId;
  venue: string;
  faces: number;
  packageId: PackageId;
  balloons: boolean;
  guestName: string;
  whatsapp: string;
  notes: string;
  status: "requested";
};

export type BookingDraft = Omit<BookingRequest, "id" | "createdAt" | "status">;

const ID_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function makeId(): string {
  let id = "PCR-";
  for (let i = 0; i < 4; i++) {
    id += ID_CHARS[Math.floor(Math.random() * ID_CHARS.length)];
  }
  return id;
}

type BookingState = {
  requests: BookingRequest[];
  addRequest: (draft: BookingDraft) => BookingRequest;
  cancelRequest: (id: string) => void;
};

export const useBookings = create<BookingState>()(
  persist(
    (set, get) => ({
      requests: [],
      addRequest: (draft) => {
        const request: BookingRequest = {
          ...draft,
          id: makeId(),
          createdAt: new Date().toISOString(),
          status: "requested",
        };
        set({ requests: [request, ...get().requests] });
        return request;
      },
      cancelRequest: (id) =>
        set({ requests: get().requests.filter((request) => request.id !== id) }),
    }),
    { name: "pintacaritas-requests" },
  ),
);
