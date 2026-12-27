import Link from "next/link";
import Fx from "@/components/Fx";

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata = { title: "Page not found — AutoJukti", description: "This page does not exist." };

export default function NotFound() {
  return (
    <section data-scene="top" className="relative grid min-h-screen place-items-center overflow-hidden px-5 py-28 text-center">
      <Fx scene="sphere" />
      <div className="relative">
        <img src={`${BP}/brand/icon-white.png`} alt="AutoJukti logo" width={476} height={460} className="mx-auto h-20 w-auto" />
        <h1 className="h1 mt-4">404 <em>lost</em></h1>
        <p className="mt-3 text-white/70">This page does not exist.</p>
        <p lang="bn" className="bn text-cyan">পেজটি পাওয়া যায়নি।</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-light">Home</Link>
          <Link href="/services" className="btn btn-ghost">Services</Link>
          <Link href="/blog" className="btn btn-ghost">Blog</Link>
        </div>
      </div>
    </section>
  );
}
