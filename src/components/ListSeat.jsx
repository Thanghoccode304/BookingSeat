import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleSeat } from "../redux/bookingActions";
import { SEAT_PRICING } from "../redux/bookingReducer";

const formatVND = (amount) =>
  new Intl.NumberFormat("vi-VN").format(amount) + "đ";

const ListSeat = () => {
  const dispatch = useDispatch();
  const { seatRows, pendingSeats } = useSelector((state) => state.booking);

  const pendingSet = new Set(pendingSeats.map((s) => s.soGhe));

  const getSeatClass = (seat, isPending) => {
    const base =
      "relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-t-xl rounded-b-md text-[11px] font-semibold transition-all duration-150 select-none";

    if (seat.daDat) {
      return `${base} cursor-not-allowed bg-rose-950/70 text-rose-400/60 border border-rose-800/60`;
    }

    if (isPending) {
      return `${base} cursor-pointer bg-emerald-500 text-slate-950 border border-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.65)] scale-105 font-bold`;
    }

    if (seat.loaiGhe === "SWEETBOX") {
      return `${base} cursor-pointer bg-fuchsia-950/60 text-fuchsia-200 border border-fuchsia-500/60 hover:bg-fuchsia-500/30 hover:border-fuchsia-300 hover:-translate-y-0.5`;
    }

    if (seat.loaiGhe === "VIP") {
      return `${base} cursor-pointer bg-amber-950/40 text-amber-200 border border-amber-500/60 hover:bg-amber-500/25 hover:border-amber-300 hover:-translate-y-0.5`;
    }

    return `${base} cursor-pointer bg-slate-800/90 text-slate-200 border border-slate-600/80 hover:bg-slate-700 hover:border-slate-300 hover:-translate-y-0.5`;
  };

  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-4 sm:p-6 shadow-2xl backdrop-blur-md">
      {/* Screen */}
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <div className="cinema-screen mx-auto w-11/12" />
        <div className="cinema-screen-glow mx-auto h-8 w-full" />
        <p className="-mt-5 text-xs font-semibold tracking-[0.35em] text-slate-300 uppercase">
          Màn hình / Screen
        </p>
      </div>

      {/* Seat Map */}
      <div className="overflow-x-auto pb-2">
        <div className="mx-auto inline-flex min-w-full flex-col items-center gap-2.5">
          {seatRows.map((row, rowIndex) => {
            if (!row.hang) {
              return (
                <div
                  key={`header-${rowIndex}`}
                  className="flex items-center gap-1.5 sm:gap-2 mb-1"
                >
                  <span className="w-7 text-center text-xs font-bold text-slate-500" />
                  {row.danhSachGhe.map((col, idx) => (
                    <React.Fragment key={col.soGhe}>
                      <span className="flex h-6 w-9 sm:w-10 items-center justify-center text-xs font-bold text-slate-400">
                        {col.soGhe}
                      </span>
                      {idx === 5 && (
                        <span className="w-4 sm:w-7" aria-hidden="true" />
                      )}
                    </React.Fragment>
                  ))}
                  <span className="w-7 text-center text-xs font-bold text-slate-500" />
                </div>
              );
            }

            return (
              <div
                key={row.hang}
                className="flex items-center gap-1.5 sm:gap-2"
              >
                <span className="w-7 text-center text-xs font-bold text-amber-400">
                  {row.hang}
                </span>

                {row.danhSachGhe.map((seat, idx) => {
                  const isPending = pendingSet.has(seat.soGhe);
                  return (
                    <React.Fragment key={seat.soGhe}>
                      <button
                        type="button"
                        disabled={seat.daDat}
                        onClick={() => dispatch(toggleSeat(seat))}
                        title={
                          seat.daDat
                            ? `${seat.soGhe} — Đã đặt`
                            : `${seat.soGhe} (${seat.tenLoaiGhe}) — ${formatVND(seat.gia)}`
                        }
                        aria-label={`Ghế ${seat.soGhe} ${seat.tenLoaiGhe}`}
                        className={getSeatClass(seat, isPending)}
                      >
                        {seat.daDat ? "×" : idx + 1}
                      </button>
                      {idx === 5 && (
                        <span className="w-4 sm:w-7" aria-hidden="true" />
                      )}
                    </React.Fragment>
                  );
                })}

                <span className="w-7 text-center text-xs font-bold text-amber-400">
                  {row.hang}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-8 grid grid-cols-2 gap-3 border-t border-slate-800 pt-5 sm:grid-cols-3 lg:grid-cols-5">
        <div className="flex items-center gap-2.5 text-xs text-slate-300">
          <span className="h-5 w-5 shrink-0 rounded-t-md rounded-b-sm border border-slate-600 bg-slate-800" />
          <div>
            <p className="font-semibold text-white">Thường (A–C)</p>
            <p className="text-slate-400">
              {formatVND(SEAT_PRICING.STANDARD.price)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-xs text-slate-300">
          <span className="h-5 w-5 shrink-0 rounded-t-md rounded-b-sm border border-amber-500/80 bg-amber-950/60" />
          <div>
            <p className="font-semibold text-amber-300">VIP (D–H)</p>
            <p className="text-slate-400">
              {formatVND(SEAT_PRICING.VIP.price)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-xs text-slate-300">
          <span className="h-5 w-5 shrink-0 rounded-t-md rounded-b-sm border border-fuchsia-500/80 bg-fuchsia-950/70" />
          <div>
            <p className="font-semibold text-fuchsia-300">Sweetbox (I–J)</p>
            <p className="text-slate-400">
              {formatVND(SEAT_PRICING.SWEETBOX.price)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-xs text-slate-300">
          <span className="h-5 w-5 shrink-0 rounded-t-md rounded-b-sm border border-emerald-300 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
          <div>
            <p className="font-semibold text-emerald-300">Đang chọn</p>
            <p className="text-slate-400">Hàng chờ đặt</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-xs text-slate-300">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-t-md rounded-b-sm border border-rose-800 bg-rose-950/80 text-[10px] text-rose-400">
            ×
          </span>
          <div>
            <p className="font-semibold text-rose-400">Đã đặt</p>
            <p className="text-slate-400">Không khả dụng</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListSeat;
