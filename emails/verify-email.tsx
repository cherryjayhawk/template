import {
    Body,
    Container,
    Head,
    Heading,
    Hr,
    Html,
    Preview,
    Section,
    Text,
} from "@react-email/components";

type OTPType = "email-verification" | "sign-in" | "forget-password";

interface VerifyEmailOTPProps {
    otp: string;
    type: OTPType;
}

const titles: Record<OTPType, string> = {
    "email-verification": "Verify your email address",
    "sign-in": "Your sign-in code",
    "forget-password": "Reset your password",
};

const descriptions: Record<OTPType, string> = {
    "email-verification":
        "Use the code below to verify your email address. It expires in 10 minutes.",
    "sign-in":
        "Use the code below to sign in to your account. It expires in 10 minutes.",
    "forget-password":
        "Use the code below to reset your password. It expires in 10 minutes.",
};

const footers: Record<OTPType, string> = {
    "email-verification":
        "If you didn't create an account, you can safely ignore this email.",
    "sign-in":
        "If you didn't request this code, you can safely ignore this email.",
    "forget-password":
        "If you didn't request a password reset, you can safely ignore this email.",
};

export default function VerifyEmailOTP({ otp, type }: VerifyEmailOTPProps) {
    return (
        <Html>
            <Head />
            <Preview>{titles[type]}</Preview>
            <Body style={main}>
                <Container style={container}>
                    <Heading style={heading}>{titles[type]}</Heading>
                    <Text style={paragraph}>{descriptions[type]}</Text>
                    <Section style={codeContainer}>
                        <Text style={codeText}>{otp}</Text>
                    </Section>
                    <Text style={hint}>
                        Enter this code in the app to continue. Do not share this code with
                        anyone.
                    </Text>
                    <Hr style={hr} />
                    <Text style={footer}>{footers[type]}</Text>
                </Container>
            </Body>
        </Html>
    );
}

const main = {
    backgroundColor: "#f6f9fc",
    fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
};

const container = {
    backgroundColor: "#ffffff",
    margin: "0 auto",
    padding: "40px 24px",
    borderRadius: "8px",
    maxWidth: "480px",
};

const heading = {
    fontSize: "24px",
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: "16px",
};

const paragraph = {
    fontSize: "16px",
    lineHeight: "24px",
    color: "#4a4a4a",
    marginBottom: "24px",
};

const codeContainer = {
    background: "#f4f4f5",
    borderRadius: "8px",
    margin: "0 auto 24px",
    padding: "16px",
    textAlign: "center" as const,
};

const codeText = {
    fontSize: "40px",
    fontWeight: "700",
    letterSpacing: "12px",
    color: "#1a1a1a",
    margin: "0",
    fontVariantNumeric: "tabular-nums",
};

const hint = {
    fontSize: "14px",
    color: "#6b7280",
    marginBottom: "24px",
};

const hr = {
    borderColor: "#e6ebf1",
    margin: "0 0 24px",
};

const footer = {
    fontSize: "13px",
    color: "#9ca3af",
};
