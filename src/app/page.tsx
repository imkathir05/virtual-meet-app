import Link from "next/link";
import { ZoomLogo } from "@/components/zoom/ZoomLogo";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f5f5f5]">
      <header className="flex items-center justify-between border-b border-[#e5e5e5] bg-white px-6 py-3">
        <div className="flex items-center gap-3">
          <ZoomLogo />
          <span className="text-xl font-semibold text-[#232333]">Zoom</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-md px-4 py-2 text-sm font-medium text-[#232333] hover:bg-[#f5f5f5]"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="rounded-md bg-[#0E72ED] px-4 py-2 text-sm font-medium text-white hover:bg-[#0c63d4]"
          >
            Sign Up Free
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-[#232333] md:text-5xl">
          Video conferencing for everyone
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-[#747487]">
          Connect with anyone, anywhere. Host meetings, join with a code, and
          collaborate face-to-face.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/register"
            className="rounded-md bg-[#0E72ED] px-8 py-3 font-medium text-white hover:bg-[#0c63d4]"
          >
            Sign Up — It&apos;s Free
          </Link>
          <Link
            href="/login"
            className="rounded-md border border-[#ced4da] bg-white px-8 py-3 font-medium text-[#232333] hover:bg-[#f5f5f5]"
          >
            Join a Meeting
          </Link>
        </div>
      </section>

      <section className="border-t border-[#e5e5e5] bg-white py-16">
        <div className="mx-auto grid max-w-4xl gap-8 px-6 md:grid-cols-3">
          {[
            { title: "HD Video", desc: "Crystal clear video and audio quality" },
            { title: "Screen Share", desc: "Share your screen with one click" },
            { title: "Secure", desc: "Encrypted meetings you can trust" },
          ].map((item) => (
            <div key={item.title} className="text-center">
              <h3 className="font-semibold text-[#232333]">{item.title}</h3>
              <p className="mt-2 text-sm text-[#747487]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
