"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { signIn } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter()

  const handleLogin = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const userData = Object.fromEntries(formData.entries());

    console.log("get info", {
      email: userData.email,
    });

    const { data, error } = await signIn.email({
      email: userData.email,
      password: userData.password,
      callbackURL: "/",
    });

    if (error) {
      console.log("Login error:", error.message);
      alert(error.message);
      return;
    }

    if (data) {
      console.log("signin successful", data);
      alert("Login successful!");
      router.push("/");
      router.refresh();
    }
  };

  return (
    <section className="flex flex-1 items-center justify-center bg-[#e5f5f9] px-6 py-16">
      <div className="w-full max-w-md rounded-lg border border-zinc-200/80 bg-white p-8 shadow-sm">
        <div className="text-center">
          <h1 className="text-3xl tracking-tight text-zinc-950">Welcome back</h1>
          <p className="mt-2 text-sm text-zinc-500">
            Log in to continue planning your next adventure
          </p>
        </div>

        <form
          onSubmit={handleLogin}
          className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-zinc-700"
            >
              Email address
            </label>
            <div className="relative mt-2">
              <Mail
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-400"
                aria-hidden="true"
              />
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-md border border-zinc-200 py-2.5 pr-3 pl-9 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-zinc-700"
              >
                Password
              </label>
              <Link
                href="/help"
                className="text-xs text-cyan-600 transition-colors hover:text-cyan-700"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative mt-2">
              <Lock
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-400"
                aria-hidden="true"
              />
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                placeholder="••••••••"
                className="w-full rounded-md border border-zinc-200 py-2.5 pr-10 pl-9 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-400 transition-colors hover:text-zinc-600"
              >
                {showPassword ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-zinc-600">
            <input
              type="checkbox"
              name="remember"
              className="size-4 rounded border-zinc-300 accent-cyan-500"
            />
            Remember me
          </label>

          <button
            type="submit"
            className="w-full rounded-md bg-cyan-500 px-4 py-3 text-sm font-semibold tracking-wider text-white uppercase transition-colors hover:bg-cyan-600"
          >
            Log In
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-500">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-medium text-cyan-600 transition-colors hover:text-cyan-700"
          >
            Sign up
          </Link>
        </p>
      </div>
    </section>
  );
}
