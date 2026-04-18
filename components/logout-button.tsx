"use client";

import { useState } from "react";
import { signOut } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export function LogoutButton() {
    const [isPending, setIsPending] = useState(false);
    const router = useRouter();

    const handleLogout = async () => {
        setIsPending(true);
        await signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/login");
                    router.refresh();
                },
            },
        });
        setIsPending(false);
    };

    return (
        <Button 
            variant="outline" 
            onClick={handleLogout} 
            disabled={isPending}
        >
            {isPending ? "Logging out..." : "Log out"}
        </Button>
    );
}
