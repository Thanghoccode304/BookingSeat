import React from "react";
import ListSeat from "./ListSeat";
import Cart from "./Cart";

const BookingSeat = () => {
  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5 shadow-xl backdrop-blur-md md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 items-center rounded-lg bg-gradient-to-r from-rose-600 to-red-500 px-3 text-sm font-black tracking-wider text-white shadow-md shadow-rose-900/40">
              BOX
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                Cinema Booking Seat
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Đặt Vé Xem Phim Trực Tuyến
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Chọn ghế yêu thích của bạn.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-slate-200">
              🎬 <strong className="text-white">Dune: Part Three</strong>
            </span>
            <span className="rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-slate-200">
              📍 Phòng 05 • IMAX 2D
            </span>
            <span className="rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-slate-200">
              🕗 20:00 — Hôm nay
            </span>
          </div>
        </header>

        {/* Main Grid */}
        <main className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="lg:col-span-8">
            <ListSeat />
          </section>
          <aside className="lg:col-span-4">
            <Cart />
          </aside>
        </main>
      </div>
    </div>
  );
};

export default BookingSeat;
