import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SignIn",
  description: "SignIn Page",
};

export default function LoginLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
