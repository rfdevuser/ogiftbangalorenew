import { Link } from "react-router-dom";
import { Gift } from "lucide-react";

// Place <CouponQRCode /> anywhere on the home page.
export default function CouponQRCode() {
  return (
    <section className="py-12 px-4">
      <div className="mx-auto max-w-3xl rounded-3xl bg-gradient-to-br from-primary to-primary/70 p-1 shadow-xl">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 rounded-[1.4rem] bg-background p-6 md:p-10">
          <Link to="/kairalee-coupon" className="shrink-0 rounded-2xl border-4 border-primary/20 bg-white p-3 transition-transform hover:scale-105">
            <img src="/coupons/kairalee-coupon-qr.png" alt="QR code to claim the Kairalee Nikethan student coupon" className="h-40 w-40 md:h-48 md:w-48" />
          </Link>
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <Gift className="h-3.5 w-3.5" /> Exclusive offer
            </span>
            <h2 className=" text-2xl md:text-3xl font-bold text-foreground">Kairalee Nikethan students</h2>
            <p className=" text-muted-foreground">Scan the code to claim your OGIFT gift coupon, delivered straight to your inbox.</p>
            <Link to="/kairalee-coupon" className=" inline-flex h-14 items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90">
              Or tap here to claim
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
