import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-mist px-6 text-center">
      <p className="text-[16px] font-medium uppercase text-blue">404</p>
      <h1 className="text-[40px] font-medium leading-[1.15] text-ink lg:text-[56px]">
        This page read too little.
      </h1>
      <p className="max-w-[480px] text-[16px] font-medium leading-[1.5] text-ink/70">
        The page you&rsquo;re looking for doesn&rsquo;t exist — but the signal is
        back on the home page.
      </p>
      <Link
        href="/"
        className="rounded-pill bg-ink px-6 py-3 text-[14px] font-medium text-white transition-transform duration-200 hover:scale-[1.04]"
      >
        Back to home
      </Link>
    </main>
  );
}
