"use client";

import { useSession } from "@/lib/auth-client";

import { Loader2 } from "lucide-react";
import ProfileForm from "./form";

const ProfilePage = () => {
    const { data: session, isPending } = useSession();

    if (isPending) {
        return (
            <div className="flex min-h-[400px] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
        );
    }

    if (!session) {
        return (
            <div className="flex min-h-[400px] items-center justify-center">
                <p className="text-gray-500">
                    Please sign in to view your profile.
                </p>
            </div>
        );
    }

    return <ProfileForm user={session.user} />;
};

export default ProfilePage;