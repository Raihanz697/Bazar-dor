"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function SignInPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (searchParams.get("auth") === "required") {
      toast.error("বিস্তারিত দেখতে আগে সাইন ইন করুন");
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const { error } = await authClient.signIn.email({
      email,
      password,
    });

    setLoading(false);
    if (error) {
      toast.error(error.message || "সাইন ইন ব্যর্থ হয়েছে");
      return;
    }

    toast.success("সাইন ইন সফল হয়েছে!");
    router.push("/");
    router.refresh();
  };

  const handleSocial = async (provider: "google" | "github") => {
    await authClient.signIn.social({
      provider,
      callbackURL: "/",
    });
  };

  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-10">
      <div className="w-full rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
        <h1 className="text-center text-2xl font-bold text-gray-900">সাইন ইন</h1>
        <p className="mt-1 text-center text-sm text-gray-600">
          বিস্তারিত দাম ও প্রোফাইল দেখতে অ্যাকাউন্টে লগইন করুন।
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="label text-sm font-medium">ইমেইল</label>
            <input
              type="email"
              name="email"
              required
              placeholder="you@example.com"
              className="input input-bordered w-full"
            />
          </div>

          <div>
            <label className="label text-sm font-medium">পাসওয়ার্ড</label>
            <input
              type="password"
              name="password"
              required
              minLength={8}
              placeholder="কমপক্ষে ৮ অক্ষর"
              className="input input-bordered w-full"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn w-full bg-green-700 text-white hover:bg-green-800"
          >
            {loading ? "অপেক্ষা করুন..." : "সাইন ইন"}
          </button>
        </form>

        <div className="divider text-xs text-gray-500">অথবা</div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleSocial("google")}
            className="btn btn-outline btn-sm"
          >
            Google
          </button>
          <button
            type="button"
            onClick={() => handleSocial("github")}
            className="btn btn-outline btn-sm"
          >
            GitHub
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-gray-600">
          অ্যাকাউন্ট নেই?{" "}
          <Link href="/signup" className="font-semibold text-green-700 underline">
            সাইন আপ করুন
          </Link>
        </p>
      </div>
    </div>
  );
}