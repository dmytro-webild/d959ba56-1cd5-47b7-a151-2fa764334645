import { createContext, useContext } from "react";
import { DEFAULT_SERVICE_ID, getServiceConfig, type ServiceId } from "@/components/booking/services";

export type BookingModalContextValue = {
  selectedService: ServiceId;
  setSelectedService: (service: ServiceId) => void;
  openBooking: (service?: ServiceId) => void;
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

const defaultService = getServiceConfig(DEFAULT_SERVICE_ID);
export const BOOKING_TITLE = defaultService.heading;
export const BOOKING_DESCRIPTION = defaultService.description;
