import rawSeatData from "../components/data.json";
import {
  TOGGLE_SEAT,
  REMOVE_PENDING_SEAT,
  CLEAR_PENDING_SEATS,
  CONFIRM_BOOKING,
  PAY_BOOKING,
} from "./bookingTypes";

// Bảng giá tương đương CGV (VND)
export const SEAT_PRICING = {
  STANDARD: { type: "STANDARD", label: "Thường", price: 75000 },
  VIP: { type: "VIP", label: "VIP", price: 95000 },
  SWEETBOX: { type: "SWEETBOX", label: "Sweetbox", price: 125000 },
};

const getSeatTier = (hang) => {
  if (["I", "J"].includes(hang)) return SEAT_PRICING.SWEETBOX;
  if (["D", "E", "F", "G", "H"].includes(hang)) return SEAT_PRICING.VIP;
  return SEAT_PRICING.STANDARD;
};

// Chuẩn hóa dữ liệu ghế từ data.json với phân loại & giá vé CGV
const normalizedRows = rawSeatData.map((row) => {
  if (!row.hang) return row;
  const tier = getSeatTier(row.hang);
  return {
    ...row,
    loaiGhe: tier.type,
    tenLoaiGhe: tier.label,
    danhSachGhe: row.danhSachGhe.map((seat) => ({
      ...seat,
      hang: row.hang,
      gia: tier.price,
      loaiGhe: tier.type,
      tenLoaiGhe: tier.label,
      daDat: Boolean(seat.daDat),
    })),
  };
});

const initialState = {
  seatRows: normalizedRows,
  pendingSeats: [],
  confirmedSeats: [],
};

const bookingReducer = (state = initialState, action) => {
  switch (action.type) {
    case TOGGLE_SEAT: {
      const seat = action.payload;
      if (seat.daDat) return state;

      const exists = state.pendingSeats.some((s) => s.soGhe === seat.soGhe);
      if (exists) {
        return {
          ...state,
          pendingSeats: state.pendingSeats.filter((s) => s.soGhe !== seat.soGhe),
        };
      }
      return {
        ...state,
        pendingSeats: [...state.pendingSeats, seat],
      };
    }

    case REMOVE_PENDING_SEAT: {
      return {
        ...state,
        pendingSeats: state.pendingSeats.filter((s) => s.soGhe !== action.payload),
      };
    }

    case CLEAR_PENDING_SEATS: {
      return {
        ...state,
        pendingSeats: [],
      };
    }

    case CONFIRM_BOOKING: {
      if (state.pendingSeats.length === 0) return state;

      const pendingSet = new Set(state.pendingSeats.map((s) => s.soGhe));

      const updatedRows = state.seatRows.map((row) => {
        if (!row.hang) return row;
        return {
          ...row,
          danhSachGhe: row.danhSachGhe.map((seat) =>
            pendingSet.has(seat.soGhe) ? { ...seat, daDat: true } : seat
          ),
        };
      });

      return {
        ...state,
        seatRows: updatedRows,
        confirmedSeats: [
          ...state.confirmedSeats,
          ...state.pendingSeats.map((s) => ({ ...s, daDat: true })),
        ],
        pendingSeats: [],
      };
    }

    case PAY_BOOKING: {
      if (state.pendingSeats.length === 0 && state.confirmedSeats.length === 0) {
        return state;
      }

      const pendingSet = new Set(state.pendingSeats.map((s) => s.soGhe));

      const updatedRows =
        pendingSet.size > 0
          ? state.seatRows.map((row) => {
              if (!row.hang) return row;
              return {
                ...row,
                danhSachGhe: row.danhSachGhe.map((seat) =>
                  pendingSet.has(seat.soGhe) ? { ...seat, daDat: true } : seat
                ),
              };
            })
          : state.seatRows;

      return {
        ...state,
        seatRows: updatedRows,
        pendingSeats: [],
        confirmedSeats: [],
      };
    }

    default:
      return state;
  }
};

export default bookingReducer;
