"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function AuthButtons() {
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
    return <span className="loading loading-spinner loading-sm text-green-700" />;
  }

  if (user) {
    return (
      <div className="flex items-center gap-3">
        <Link
          href="/profile"
          className="btn btn-sm sm:btn-md btn-ghost font-semibold text-gray-900"
        >
          👤 {user.name.split(" ")[0]}
        </Link>
        <button
          onClick={handleSignOut}
          className="btn btn-sm sm:btn-md btn-outline btn-error"
        >
          সাইন আউট
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 sm:gap-5">
      <Link
        href="/signin"
        className="font-semibold text-gray-900 hover:text-green-700"
      >
        সাইন ইন
      </Link>
      <Link
        href="/signup"
        className="rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-green-800 sm:px-6 sm:py-3 sm:text-base"
      >
        সাইন আপ
      </Link>
    </div>
  );
}