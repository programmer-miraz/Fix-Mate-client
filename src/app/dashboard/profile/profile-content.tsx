"use client";

import Link from "next/link";
import { UserRound } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";import { Skeleton } from "@/components/ui/skeleton";
import { useSession } from "@/lib/auth-client";
import ProfileForm, { type ProfileUser } from "./form";

// Loads the Better Auth session on the client, then hands the user data to
// the presentational ProfileForm component.
export default function ProfileContent() {
    const { data: session, isPending } = useSession();

    // Session still loading: show skeleton cards instead of an empty form.
    if (isPending) {
        return (
            <div className="mx-auto w-full max-w-5xl space-y-6 p-4 sm:p-6 lg:p-10">
                <div>
                    <Skeleton className="h-8 w-56 bg-blue-100/70" />
                    <Skeleton className="mt-3 h-4 w-80 max-w-full bg-blue-100/70" />
                </div>
                <Skeleton className="h-44 w-full rounded-2xl bg-blue-100/70" />
                <Skeleton className="h-80 w-full rounded-2xl bg-blue-100/70" />
            </div>
        );
    }

    // Not signed in: show a friendly message instead of the form.
    if (!session?.user) {
        return (
            <div className="mx-auto flex min-h-[50vh] w-full max-w-xl flex-col items-center justify-center px-4 text-center">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <UserRound className="size-7" />
                </span>
                <p className="mt-5 text-lg font-semibold text-slate-900">
                    You need to sign in
                </p>
                <p className="mt-2 text-sm text-slate-500">
                    Please sign in to view and update your profile.
                </p>
                <Link
                    href="/sign-in"
                    className={`${buttonVariants({
                        className:
                            "mt-6 h-11 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 text-white transition hover:from-blue-700 hover:to-cyan-600",
                    })}`}
                >
                    Sign In
                </Link>
            </div>
        );
    }

    // Normalize the session user into the shape ProfileForm expects.
    const user: ProfileUser = {
        id: session.user.id,
        name: session.user.name ?? "",
        email: session.user.email ?? "",
        image: session.user.image ?? "",
        role: session.user.role ?? null,
        phone: session.user.phone ?? null,
        area: session.user.area ?? null,
        bio: session.user.bio ?? null,
    };

    return (
        <div>
            <ProfileForm user={user} />
        </div>
    );
}
