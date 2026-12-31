"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function SignUpPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const { error } = await authClient.signUp.email({
      name,
      email,
      password,
    });

    setLoading(false);
    if (error) {
      toast.error(error.message || "রেজিস্ট্রেশন ব্যর্থ হয়েছে");
      return;
    }

    toast.success("রেজিস্ট্রেশন সফল হয়েছে! এখন সাইন ইন করুন।");
    router.push("/signin");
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
        <h1 className="text-center text-2xl font-bold text-gray-900">
          অ্যাকাউন্ট তৈরি করুন
        </h1>
        <p className="mt-1 text-center text-sm text-gray-600">
          বিনা খরচে সাইন আপ করে সব পণ্যের বিস্তারিত দাম দেখুন।
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="label text-sm font-medium">নাম</label>
            <input
              type="text"
              name="name"
              required
              minLength={3}
              placeholder="যেমন: রহিম উদ্দিন"
              className="input input-bordered w-full"
            />
          </div>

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
            {loading ? "অপেক্ষা করুন..." : "সাইন আপ"}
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
          আগে থেকেই অ্যাকাউন্ট আছে?{" "}
          <Link href="/signin" className="font-semibold text-green-700 underline">
            সাইন ইন করুন
          </Link>
        </p>
      </div>
    </div>
  );
}