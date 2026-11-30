
"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="flex min-h-[80vh] items-center justify-center bg-blue-50/50 px-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
                <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-red-50">
                    <AlertTriangle className="size-8 text-red-500" />
                </div>

                <h1 className="text-2xl font-bold text-gray-900">
                    Something Went Wrong!
                </h1>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                    Sorry, something unexpected happened.
                    Please try again or return to the homepage.
                </p>

                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                    <Button onClick={() => reset()} className="bg-blue-600 hover:bg-blue-700">
                        <RefreshCw className="mr-2 size-4" />
                        Try Again
                    </Button>

                    <Button  variant="outline">
                        <Link href="/">
                            <Home className="mr-2 size-4" />
                            Back to Home
                        </Link>
                    </Button>
                </div>
            </div>
        </main>
    );
}
