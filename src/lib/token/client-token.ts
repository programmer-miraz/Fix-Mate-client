import { authClient } from "@/lib/auth-client";

export const getClientToken = async () => {
    const { data, error } = await authClient.token();

    console.log("JWT Data:", data);
    console.log("JWT Error:", error);

    if (error || !data) {
        throw new Error("Failed to get JWT token");
    }

    return data.token;
};