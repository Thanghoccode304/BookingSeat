import {
  TOGGLE_SEAT,
  REMOVE_PENDING_SEAT,
  CLEAR_PENDING_SEATS,
  CONFIRM_BOOKING,
  PAY_BOOKING,
} from "./bookingTypes";

export const toggleSeat = (seat) => ({
  type: TOGGLE_SEAT,
  payload: seat,
});

export const removePendingSeat = (soGhe) => ({
  type: REMOVE_PENDING_SEAT,
  payload: soGhe,
});

export const clearPendingSeats = () => ({
  type: CLEAR_PENDING_SEATS,
});

export const confirmBooking = () => ({
  type: CONFIRM_BOOKING,
});

export const payBooking = () => ({
  type: PAY_BOOKING,
});
