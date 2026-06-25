import Link from "next/link";

const buttonClassName =
  "inline-flex min-w-36 items-center justify-center rounded-lg px-6 py-2.5 text-sm font-medium text-white transition focus:outline-none focus:ring-2 focus:ring-offset-2";

export default function Page() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-beach-ink">
          Home Page
        </h1>
        <p className="mt-2 text-beach-ink-muted">Welcome to Home Page</p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/login"
          className={`${buttonClassName} bg-beach-coral hover:bg-beach-coral-dark focus:ring-beach-coral/40`}
        >
          Login
        </Link>
        <Link
          href="/signup"
          className={`${buttonClassName} bg-beach-coral hover:bg-beach-coral-dark focus:ring-beach-coral/40`}
        >
          Sign up
        </Link>
      </div>
    </div>
  );
}
