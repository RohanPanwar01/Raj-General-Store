
import {
  MapPin,
  Phone,
  Heart,
  ArrowUpRight,
  ShoppingBag,
  Code2
} from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative mt-12 overflow-hidden bg-gradient-to-br from-[#101b2d] via-[#172337] to-[#0b1423] text-white"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-green-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pb-6 pt-12">

        {/* Main Footer */}
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-3">

          {/* Store Information */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500 text-white shadow-lg shadow-green-500/20">
                <ShoppingBag size={25} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold tracking-wide">
                  RAJ GENERAL STORE
                </h2>
                <p className="text-xs font-medium tracking-widest text-green-400">
                  QUALITY • VALUE • TRUST
                </p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-7 text-slate-400">
              Your trusted destination for quality stationery
              products at wholesale and retail prices.
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-5 text-lg font-bold">
              Get In Touch
            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3 text-sm text-slate-300">
                <MapPin className="shrink-0 text-green-400" size={19} />
                <span>Nasrullaganj, Madhya Pradesh</span>
              </div>

              <a
                href="https://wa.me/917489522034"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-slate-300 transition hover:text-green-400"
              >
                <Phone className="shrink-0 text-green-400" size={19} />
                <span>+91 74895 22034</span>
                <ArrowUpRight size={14} />
              </a>

            </div>
          </div>

          {/* Developer Information */}
          <div>
            <h3 className="mb-5 text-lg font-bold">
              Website Credits
            </h3>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-green-500/40 hover:bg-white/[0.07]">

              <div className="mb-3 flex items-center gap-2">
                <Code2 size={19} className="text-green-400" />
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Designed & Developed By
                </span>
              </div>

              <a
                href="https://rohanportfolio-yhvc.onrender.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-xl font-extrabold text-white transition hover:text-green-400"
              >
                Rohan Panwar
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              <p className="mt-2 text-xs leading-6 text-slate-400">
                Web Developer • React.js • UI/UX Design
              </p>

              <div className="mt-3 inline-flex rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                Available for Web Projects
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-white">
              Raj General Store
            </span>
            . All Rights Reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-slate-400">
            Made with
            <Heart size={13} className="fill-red-500 text-red-500" />
            in India
          </p>

        </div>

      </div>
    </footer>
  );
}
