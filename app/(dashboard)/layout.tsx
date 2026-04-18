import { redirect } from "next/navigation";
import { Chatbot } from "@/components/chatbot/chatbot";
import { getCachedSession } from "@/lib/get-cache-session";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getCachedSession();

    if (!session) {
        redirect("/login");
    }

    return <>{children}<Chatbot /></>;
}
