"use client";

import Link from "next/link";
import Image from "next/image";
import favicon from "../app/favicon.ico";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Brand */}
          <div className="flex">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src={favicon}
                alt="logo"
                width={28}
                height={28}
                className="rounded-md"
              />
              <span className="text-lg font-semibold tracking-tight text-gray-900">
                Job Board
              </span>
            </Link>
          </div>

          {/* Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/jobs"
              className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md"
            >
              Browse Jobs
            </Link>

            {/* loading стан (опційно) */}
            {status === "loading" && (
              <span className="text-sm text-gray-500">Loading...</span>
            )}

            {status !== "loading" && session ? (
              <>
                <Link
                  href="/jobs/post"
                  className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md"
                >
                  Post a Job
                </Link>
                <Link
                  href="/dashboard"
                  className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: "/auth/signin" })}
                  className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                href="/auth/signin"
                className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
