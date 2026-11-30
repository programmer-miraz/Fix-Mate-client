
import { Button } from "@/components/ui/button";
import { ShieldAlert } from "lucide-react";
import Link from "next/link";


export default function UnauthorizedPage() {
    return (
        <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
            <ShieldAlert className="mb-4 h-16 w-16 text-red-500" />

            <h1 className="text-3xl font-bold text-gray-900">
                Access Denied!
            </h1>

            <p className="mt-3 max-w-md text-gray-600">
                Sorry, you don&#39;t have permission to access this page.
                Please go back to your dashboard.
            </p>

            <div className="mt-6 flex gap-3">
                <Button >
                    <Link href="/">Go to Home</Link>
                </Button>

                <Button variant="outline" >
                    <Link href="/dashboard">Go to Dashboard</Link>
                </Button>
            </div>
        </div>
    );
}
