"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function UpdateProfilePage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [name, setName] = useState(session?.user?.name || "");
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (name.trim().length < 3) {
      toast.error("নাম কমপক্ষে ৩ অক্ষরের হতে হবে");
      return;
    }

    setLoading(true);
    const { error } = await authClient.updateUser({
      name: name.trim(),
    });
    setLoading(false);

    if (error) {
      toast.error(error.message || "তথ্য আপডেট ব্যর্থ হয়েছে");
      return;
    }

    toast.success("তথ্য সফলভাবে আপডেট হয়েছে!");
    router.push("/profile");
    router.refresh();
  };

  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-10">
      <div className="w-full rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
        <h1 className="text-center text-2xl font-bold text-gray-900">
          তথ্য আপডেট করুন
        </h1>
        <p className="mt-1 text-center text-sm text-gray-600">
          আপনার নতুন নাম লিখে আপডেট বাটনে ক্লিক করুন।
        </p>

        <form onSubmit={handleUpdate} className="mt-6 space-y-4">
          <div>
            <label className="label text-sm font-medium">নাম</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={3}
              placeholder="আপনার নতুন নাম লিখুন"
              className="input input-bordered w-full"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn w-full bg-green-700 text-white hover:bg-green-800"
          >
            {loading ? "আপডেট হচ্ছে..." : "Update Information"}
          </button>
        </form>

        <div className="mt-4 text-center">
          <Link href="/profile" className="text-sm text-gray-600 hover:underline">
            ← প্রোফাইলে ফিরে যান
          </Link>
        </div>
      </div>
    </div>
  );
}