import Link from "next/link";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CheckEmailPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Check your email</CardTitle>
                <CardDescription>
                    We&apos;ve sent you a verification link
                </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
                <div className="text-4xl">📬</div>
                <p className="text-sm text-muted-foreground">
                    Please check your inbox and click the verification link to activate
                    your account. The link expires in 24 hours.
                </p>
                <p className="text-sm text-muted-foreground">
                    Didn&apos;t receive an email? Check your spam folder.
                </p>
            </CardContent>
            <CardFooter className="justify-center">
                <Button variant="link" asChild>
                    <Link href="/login">Back to sign in</Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
