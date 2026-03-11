"use client";

import { AlertCircle, Loader2 } from "lucide-react";

interface StatusBannerProps {
    state: "loading" | "error";
    message?: string;
}

const LOADING_MESSAGES = [
    "Parsing your data…",
    "Computing sales metrics…",
    "Prompting Llama 3.3 70B…",
    "Crafting executive summary…",
    "Building your PDF…",
];

export default function StatusBanner({ state, message }: StatusBannerProps) {
    if (state === "loading") {
        return (
            <div className="banner loading" role="status" aria-live="polite" id="loading-banner">
                <Loader2 className="banner-icon" size={18} style={{ animation: "spin 1s linear infinite" }} />
                <span>{message || LOADING_MESSAGES[0]}</span>
            </div>
        );
    }

    return (
        <div className="banner error" role="alert" id="error-banner">
            <AlertCircle className="banner-icon" size={18} />
            <span>{message || "Something went wrong. Please try again."}</span>
        </div>
    );
}
