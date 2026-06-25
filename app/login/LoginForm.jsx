import Link from "next/link";

const inputClassName =
  "w-full rounded-lg border border-beach-sand-dark bg-beach-sand/40 px-3.5 py-2.5 text-beach-ink placeholder:text-beach-ink-muted/60 outline-none transition focus:border-beach-ocean focus:ring-2 focus:ring-beach-ocean/25";

const labelClassName = "mb-1.5 block text-sm font-medium text-beach-ink";

export default function LoginForm() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="rounded-2xl border border-white/60 bg-white/80 p-8 shadow-xl shadow-beach-ocean/10 backdrop-blur-sm">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-semibold tracking-tight text-beach-ink">
              Welcome back
            </h1>
            <p className="mt-2 text-sm text-beach-ink-muted">
              Sign in to continue
            </p>
          </div>

          <form className="space-y-5" action="#" method="post">
            <div>
              <label htmlFor="username" className={labelClassName}>
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                required
                placeholder="Enter your username"
                className={inputClassName}
              />
            </div>

            <div>
              <label htmlFor="password" className={labelClassName}>
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="Enter your password"
                className={inputClassName}
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-beach-coral px-4 py-2.5 text-sm font-medium text-white transition hover:bg-beach-coral-dark focus:outline-none focus:ring-2 focus:ring-beach-coral/40 focus:ring-offset-2"
            >
              Sign in
            </button>

            <div className="text-center text-blue-800">
              <Link href="/signup">Don't have an account? <u>Sign up</u></Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
