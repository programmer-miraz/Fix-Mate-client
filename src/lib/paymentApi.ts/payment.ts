import { getClientToken } from "../token/client-token";

const BASE_URL = process.env.NEXT_PUBLIC_BETTER_AUTH

export const handlePayment = async (bookingId: string) => {
    try {
        const token = await getClientToken();
        const res = await fetch(
            `${BASE_URL}/api/payments/create-checkout-session`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                         authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ bookingId }),
            }
        );

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message || "Payment failed");
        }

        window.location.href = data.url;

    } catch (error) {
        console.error("Payment Error:", error);
    }
};

// Get customer payment history
export const getCustomerPayments = async (email: string) => {
    const res = await fetch(`${BASE_URL}/payments/${email}`);
    return res.json();
};