import { createContext, useContext } from "react";

export type BookingModalContextValue = {
  openBooking: () => void;
  closeBooking: () => void;
};

export const BookingModalContext = createContext<BookingModalContextValue | null>(null);

export const useBookingModal = () => {
  const ctx = useContext(BookingModalContext);
  if (!ctx) {
    throw new Error("useBookingModal must be used inside BookingModalProvider");
  }
  return ctx;
};

export const BOOKING_TITLE = "See what your website could look like";
export const BOOKING_DESCRIPTION =
  "Pick a time that works for you. We'll hop on a 10 to 15 minute Google Meet and I'll show you a free preview. No pressure.";
