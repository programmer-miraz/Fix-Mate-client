
import { Loader2 } from "lucide-react";

export default function Loading() {
    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
            <Loader2 className="size-10 animate-spin text-blue-600" />

            <p className="text-sm font-medium text-gray-600">
                Loading, please wait...
            </p>
        </div>
    );
}
