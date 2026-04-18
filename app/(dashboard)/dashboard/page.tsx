import { getCachedSession } from "@/lib/get-cache-session";
import { LogoutButton } from "@/components/logout-button";

export default async function DashboardPage() {
    const session = await getCachedSession();

    return (
        <main className="min-h-screen p-8">
            <div className="max-w-2xl mx-auto">
                <div className="flex justify-between items-start mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-foreground mb-2">
                            Welcome, {session?.user.name ?? "User"} 👋
                        </h1>
                        <p className="text-muted-foreground">
                            You&apos;re signed in as{" "}
                            <span className="font-medium text-foreground">
                                {session?.user.email}
                            </span>
                        </p>
                    </div>
                    <LogoutButton />
                </div>
            </div>
        </main>
    );
}
