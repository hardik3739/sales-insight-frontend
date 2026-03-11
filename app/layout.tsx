import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Sales Insight Automator | Rabbitt AI",
    description:
        "Upload your sales CSV or Excel file and receive an AI-generated executive summary PDF in seconds. Powered by Groq Llama 3.3.",
    keywords: ["sales analytics", "AI summary", "executive report", "data insights"],
    openGraph: {
        title: "Sales Insight Automator",
        description: "Upload data → AI analyses → Download PDF brief",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
