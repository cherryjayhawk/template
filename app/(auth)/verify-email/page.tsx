"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Suspense } from "react";

function VerifyEmailForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const email = searchParams.get("email") ?? "";

    const [otp, setOtp] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [isVerifying, setIsVerifying] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [resendSuccess, setResendSuccess] = useState(false);

    async function handleVerify(e: React.FormEvent) {
        e.preventDefault();
        if (!email) {
            setError("Email address is missing. Please go back and try again.");
            return;
        }
        setError(null);
        setIsVerifying(true);
        try {
            const { error } = await authClient.emailOtp.verifyEmail({
                email,
                otp: otp.trim(),
            });
            if (error) {
                setError(
                    error.code === "TOO_MANY_ATTEMPTS"
                        ? "Too many attempts. Please request a new code."
                        : error.message ?? "Invalid or expired code. Please try again."
                );
            } else {
                router.push("/login?verified=true");
            }
        } finally {
            setIsVerifying(false);
        }
    }

    async function handleResend() {
        if (!email) return;
        setError(null);
        setResendSuccess(false);
        setIsResending(true);
        try {
            const { error } = await authClient.emailOtp.sendVerificationOtp({
                email,
                type: "email-verification",
            });
            if (error) {
                setError(error.message ?? "Failed to resend code. Please try again.");
            } else {
                setResendSuccess(true);
                setOtp("");
            }
        } finally {
            setIsResending(false);
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Check your email</CardTitle>
                <CardDescription>
                    We sent a 6-digit code to{" "}
                    <span className="font-medium text-foreground">{email || "your email"}</span>.
                    Enter it below to verify your account.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form id="verify-email-form" onSubmit={handleVerify} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="otp-input">Verification code</Label>
                        <Input
                            id="otp-input"
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            maxLength={6}
                            placeholder="123456"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                            className="text-center text-2xl tracking-widest font-mono"
                            autoComplete="one-time-code"
                            autoFocus
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-destructive" role="alert">
                            {error}
                        </p>
                    )}
                    {resendSuccess && (
                        <p className="text-sm text-green-600" role="status">
                            A new code has been sent to your email.
                        </p>
                    )}

                    <Button
                        id="verify-submit"
                        type="submit"
                        className="w-full"
                        disabled={isVerifying || otp.length < 6}
                    >
                        {isVerifying ? "Verifying..." : "Verify email"}
                    </Button>
                </form>
            </CardContent>
            <CardFooter className="flex-col gap-3">
                <p className="text-sm text-muted-foreground">
                    Didn&apos;t receive a code?{" "}
                    <button
                        id="resend-otp"
                        type="button"
                        onClick={handleResend}
                        disabled={isResending}
                        className="underline underline-offset-4 hover:text-primary disabled:opacity-50"
                    >
                        {isResending ? "Sending..." : "Resend code"}
                    </button>
                </p>
                <Button variant="link" asChild className="h-auto p-0 text-sm text-muted-foreground">
                    <Link href="/login">Back to sign in</Link>
                </Button>
            </CardFooter>
        </Card>
    );
}

export default function VerifyEmailPage() {
    return (
        <Suspense fallback={
            <Card>
                <CardHeader>
                    <CardTitle>Loading...</CardTitle>
                </CardHeader>
            </Card>
        }>
            <VerifyEmailForm />
        </Suspense>
    );
}

