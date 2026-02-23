import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { emailOTP } from "better-auth/plugins";
import { render } from "@react-email/components";
import { db } from "@/lib/db";
import { resend, FROM_EMAIL } from "@/lib/email";
import VerifyEmailOTP from "@/emails/verify-email";

export const auth = betterAuth({
    database: prismaAdapter(db, {
        provider: "postgresql",
    }),
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true,
    },
    plugins: [
        emailOTP({
            // Override the default link-based email verification with OTP
            overrideDefaultEmailVerification: true,
            // Automatically send OTP when a new user signs up
            sendVerificationOnSignUp: true,
            otpLength: 6,
            expiresIn: 600, // 10 minutes
            async sendVerificationOTP({ email, otp, type }) {
                const subject =
                    type === "email-verification"
                        ? "Verify your email address"
                        : type === "sign-in"
                            ? "Your sign-in code"
                            : "Reset your password";

                const html = await render(
                    VerifyEmailOTP({ otp, type })
                );

                // Not awaited intentionally — avoids timing attacks
                resend.emails.send({
                    from: FROM_EMAIL,
                    to: email,
                    subject,
                    html,
                });
            },
        }),
    ],
    trustedOrigins: [process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"],
});

export type Session = typeof auth.$Infer.Session;
