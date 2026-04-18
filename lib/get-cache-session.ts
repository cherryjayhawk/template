import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { cache } from "react";

export async function getSession() {
    return auth.api.getSession({
        headers: await headers(),
    });
}

export const getCachedSession = cache(async () => {
    return getSession();
});