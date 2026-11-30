import { redirect } from "next/navigation";
import { auth } from "../auth";
import { headers } from "next/headers";


export const requireRole = async (role: string) => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session || session?.user?.role !== role) {
        redirect("/unauthorized");
    }

    return session;
};