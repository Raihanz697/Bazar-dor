"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("সাইন আউট সফল হয়েছে");
          router.push("/");
          router.refresh();
        },
      },
    });
  };

  if (isPending) {
    return (
      <div className="mx-auto max-w-md px-4 py-12">
        <div className="skeleton h-64 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-10">
      <div className="w-full space-y-6 rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">আমার প্রোফাইল</h1>
          <p className="mt-1 text-sm text-gray-600">
            আপনার অ্যাকাউন্টের তথ্য এখানে দেখুন।
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-xl bg-base-200 p-4">
          <div className="avatar placeholder">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-700 text-xl font-bold text-white">
              {user?.image ? (
                <img
                  src={user.image}
                  alt={user.name}
                  className="h-14 w-14 rounded-full object-cover"
                />
              ) : (
                <span>{user?.name?.charAt(0).toUpperCase()}</span>
              )}
            </div>
          </div>

          <div className="overflow-hidden">
            <p className="truncate font-bold text-gray-900">{user?.name}</p>
            <p className="truncate text-sm text-gray-600">{user?.email}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Link
            href="/profile/update"
            className="btn w-full bg-green-700 text-white hover:bg-green-800"
          >
            তথ্য আপডেট করুন
          </Link>

          <button
            onClick={handleSignOut}
            className="btn btn-outline btn-error w-full"
          >
            সাইন আউট
          </button>
        </div>
      </div>
    </div>
  );
}