import {
    Body,
    Button,
    Container,
    Head,
    Heading,
    Hr,
    Html,
    Preview,
    Section,
    Text,
} from "@react-email/components";

interface ResetPasswordProps {
    resetUrl: string;
    userName: string;
}

export default function ResetPassword({
    resetUrl,
    userName,
}: ResetPasswordProps) {
    return (
        <Html>
            <Head />
            <Preview>Reset your password</Preview>
            <Body style={main}>
                <Container style={container}>
                    <Heading style={heading}>Reset your password</Heading>
                    <Text style={paragraph}>Hi {userName},</Text>
                    <Text style={paragraph}>
                        We received a request to reset the password for your account. Click
                        the button below to set a new password. This link expires in 1 hour.
                    </Text>
                    <Section style={buttonContainer}>
                        <Button style={button} href={resetUrl}>
                            Reset Password
                        </Button>
                    </Section>
                    <Hr style={hr} />
                    <Text style={footer}>
                        If you didn&apos;t request a password reset, you can safely ignore
                        this email. Your password will not be changed.
                    </Text>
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
    maxWidth: "560px",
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
    marginBottom: "16px",
};

const buttonContainer = {
    textAlign: "center" as const,
    marginTop: "24px",
    marginBottom: "24px",
};

const button = {
    backgroundColor: "#1a1a1a",
    borderRadius: "6px",
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: "600",
    padding: "12px 24px",
    textDecoration: "none",
    display: "inline-block",
};

const hr = {
    borderColor: "#e6ebf1",
    margin: "24px 0",
};

const footer = {
    fontSize: "14px",
    color: "#9ca3af",
};
