
import Link from "next/link";
import { Wrench, Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
       <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-4">
            <div className="flex min-h-[80vh] items-center justify-center">
            <div className="w-full max-w-xl text-center">

           
                {/* Error Code */}
                <h1 className="text-8xl font-extrabold tracking-tight text-blue-600 sm:text-9xl">
                    404
                </h1>

                <h2 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
                    Oops! Page Not Found
                </h2>

                <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-gray-600 sm:text-base">
                    Looks like this page needs a little repair!
                    The page you are looking for doesn&lsquo;t exist or
                    may have been moved.
                </p>

                {/* Buttons */}
                <div className="mt-8 flex flex-col justify-center gap-3  sm:flex-row">
                    <Button  className="bg-blue-600 flex gap-2 px-5 py-5 hover:bg-blue-700">
                        <Link href="/" className="flex gap-1.5">
                            <Home className="mr-2 size-4" />
                            Back to Home
                        </Link>
                    </Button>

                    <Button  variant="outline" className="px-5 py-5">
                        <Link href="/services" className="flex  gap-1.5">
                            <ArrowLeft className="mr-2 size-4" />
                            Explore Services
                        </Link>
                    </Button>
                </div>

                <p className="mt-10 text-sm text-gray-400">
                    © 2026 FixMate. All rights reserved.
                </p>
            </div>
            </div>
        </main>
    );
}
