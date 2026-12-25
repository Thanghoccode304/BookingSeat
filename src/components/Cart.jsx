import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removePendingSeat,
  clearPendingSeats,
  confirmBooking,
  payBooking,
} from "../redux/bookingActions";

const formatVND = (amount) =>
  new Intl.NumberFormat("vi-VN").format(amount) + "đ";

const getTierBadgeClass = (loaiGhe) => {
  if (loaiGhe === "SWEETBOX") {
    return "bg-fuchsia-950 text-fuchsia-300 border-fuchsia-700/70";
  }
  if (loaiGhe === "VIP") {
    return "bg-amber-950 text-amber-300 border-amber-700/70";
  }
  return "bg-slate-800 text-slate-300 border-slate-600/70";
};

const Cart = () => {
  const dispatch = useDispatch();
  const { pendingSeats, confirmedSeats } = useSelector(
    (state) => state.booking,
  );
  const [notice, setNotice] = useState(null); // { type: 'success' | 'error', message: string }

  const pendingTotal = pendingSeats.reduce((sum, seat) => sum + seat.gia, 0);
  const confirmedTotal = confirmedSeats.reduce(
    (sum, seat) => sum + seat.gia,
    0,
  );
  const grandTotal = pendingTotal + confirmedTotal;

  const showNotice = (type, message) => {
    setNotice({ type, message });
    setTimeout(() => setNotice(null), 4000);
  };

  const handleConfirm = () => {
    if (pendingSeats.length === 0) return;
    const count = pendingSeats.length;
    dispatch(confirmBooking());
    showNotice(
      "success",
      `Đặt ghế thành công! ${count} ghế đã được chuyển sang mục Đã đặt.`,
    );
  };

  const handleCheckout = () => {
    if (pendingSeats.length > 0 || confirmedSeats.length > 0) {
      const totalCount = confirmedSeats.length + pendingSeats.length;
      const totalMoney = grandTotal;
      dispatch(payBooking());
      showNotice(
        "success",
        `Đặt ghế thành công! Bạn đã thanh toán ${totalCount} ghế (${formatVND(totalMoney)}).`,
      );
      return;
    }

    showNotice(
      "error",
      "Chưa có ghế nào được chọn! Vui lòng chọn ít nhất một ghế trước khi thanh toán.",
    );
  };

  return (
    <div className="space-y-5 lg:sticky lg:top-6">
      {/* Main Booking Summary Card */}
      <div className="rounded-2xl border border-slate-800/80 bg-slate-900/80 p-5 shadow-2xl backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 className="text-lg font-bold text-white">Thông Tin Đặt Vé</h2>
          <span className="rounded-full bg-rose-600/20 px-2.5 py-0.5 text-xs font-semibold text-rose-400 border border-rose-500/30">
            Pricing
          </span>
        </div>

        {/* Notification Alert */}
        {notice && (
          <div
            role="alert"
            className={`mt-4 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
              notice.type === "success"
                ? "border-emerald-500/40 bg-emerald-950/70 text-emerald-300"
                : "border-rose-500/40 bg-rose-950/70 text-rose-300"
            }`}
          >
            {notice.type === "success" ? (
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                  clipRule="evenodd"
                />
              </svg>
            )}
            <span>{notice.message}</span>
          </div>
        )}

        {/* Section 1: Pending Seats (Hàng chờ đặt) */}
        <div className="mt-5">
          <div className="mb-2.5 flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Hàng chờ đặt ({pendingSeats.length} ghế)
            </h3>
            {pendingSeats.length > 0 && (
              <button
                type="button"
                onClick={() => dispatch(clearPendingSeats())}
                className="text-xs font-medium text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
              >
                Xóa tất cả
              </button>
            )}
          </div>

          {pendingSeats.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-700 bg-slate-950/50 p-4 text-center text-xs text-slate-400">
              Chưa có ghế nào trong hàng chờ. Hãy chọn ghế trên sơ đồ bên trái.
            </div>
          ) : (
            <div className="max-h-56 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/60">
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 bg-slate-800/90 text-[11px] uppercase text-slate-300">
                  <tr>
                    <th className="px-3 py-2">Ghế</th>
                    <th className="px-3 py-2">Loại</th>
                    <th className="px-3 py-2 text-right">Giá</th>
                    <th className="px-2 py-2 text-center">Hủy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {pendingSeats.map((seat) => (
                    <tr key={seat.soGhe} className="hover:bg-slate-800/40">
                      <td className="px-3 py-2 font-bold text-emerald-400">
                        {seat.soGhe}
                      </td>
                      <td className="px-3 py-2">
                        <span
                          className={`inline-block rounded border px-1.5 py-0.5 text-[10px] font-semibold ${getTierBadgeClass(
                            seat.loaiGhe,
                          )}`}
                        >
                          {seat.tenLoaiGhe}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-right font-medium text-slate-200">
                        {formatVND(seat.gia)}
                      </td>
                      <td className="px-2 py-2 text-center">
                        <button
                          type="button"
                          onClick={() =>
                            dispatch(removePendingSeat(seat.soGhe))
                          }
                          className="inline-flex h-6 w-6 items-center justify-center rounded-md text-slate-400 hover:bg-rose-500/20 hover:text-rose-400 transition-colors cursor-pointer"
                          title={`Bỏ chọn ghế ${seat.soGhe}`}
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-2.5 flex items-center justify-between text-xs">
            <span className="text-slate-400">Tạm tính hàng chờ</span>
            <span className="font-bold text-emerald-400">
              {formatVND(pendingTotal)}
            </span>
          </div>
        </div>

        {/* Confirm Button */}
        <button
          type="button"
          disabled={pendingSeats.length === 0}
          onClick={handleConfirm}
          className="mt-4 w-full rounded-xl bg-gradient-to-r from-rose-600 to-red-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-rose-900/40 transition-all hover:from-rose-500 hover:to-red-400 focus:outline-none focus:ring-4 focus:ring-rose-500/40 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          {pendingSeats.length > 0
            ? `Xác nhận đặt ${pendingSeats.length} ghế (${formatVND(pendingTotal)})`
            : "Chọn ghế để đặt vé"}
        </button>

        {/* Section 2: Confirmed Seats (Ghế đã đặt) */}
        <div className="mt-6 border-t border-slate-800 pt-5">
          <div className="mb-2.5 flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-rose-400">
              Ghế đã đặt ({confirmedSeats.length} ghế)
            </h3>
          </div>

          {confirmedSeats.length === 0 ? (
            <p className="text-xs text-slate-500">
              Bạn chưa xác nhận đặt ghế nào trong phiên này.
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {confirmedSeats.map((seat) => (
                <span
                  key={seat.soGhe}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-950/50 px-2.5 py-1 text-[11px] font-semibold text-rose-200"
                >
                  {seat.soGhe}
                  <span className="text-rose-400/80">
                    • {formatVND(seat.gia)}
                  </span>
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Thành tiền đã đặt</span>
            <span className="font-bold text-rose-300">
              {formatVND(confirmedTotal)}
            </span>
          </div>
        </div>

        {/* Grand Total */}
        <div className="mt-5 rounded-xl border border-slate-700/80 bg-slate-950/80 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Tổng cộng
              </p>
              <p className="text-[11px] text-slate-500">
                (Đã đặt + Đang trong hàng chờ)
              </p>
            </div>
            <p className="text-2xl font-extrabold text-amber-400">
              {formatVND(grandTotal)}
            </p>
          </div>
        </div>

        {/* Payment Button */}
        <button
          type="button"
          onClick={handleCheckout}
          className="mt-4 w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/40 transition-all hover:from-emerald-500 hover:to-teal-400 focus:outline-none focus:ring-4 focus:ring-emerald-500/40 cursor-pointer"
        >
          Thanh toán {grandTotal > 0 ? `(${formatVND(grandTotal)})` : ""}
        </button>
      </div>
    </div>
  );
};

export default Cart;
