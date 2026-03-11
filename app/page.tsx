"use client";

import { useState, useCallback } from "react";
import { ExternalLink } from "lucide-react";
import UploadForm from "@/components/UploadForm";
import StatusBanner from "@/components/StatusBanner";
import ResultCard from "@/components/ResultCard";
import { analyzeFile, AnalyzeResult } from "@/lib/api";

type AppState = "idle" | "loading" | "success" | "error";

// Rotating loading messages
const STAGES = [
    "Parsing your data…",
    "Computing sales metrics…",
    "Prompting Llama 3.3 70B…",
    "Crafting executive summary…",
    "Building your PDF…",
];

export default function Home() {
    const [appState, setAppState] = useState<AppState>("idle");
    const [error, setError] = useState<string>("");
    const [result, setResult] = useState<AnalyzeResult | null>(null);
    const [jobId, setJobId] = useState<string>("");
    const [stage, setStage] = useState(0);

    const handleSubmit = useCallback(async (file: File) => {
        setAppState("loading");
        setError("");
        setResult(null);
        setStage(0);

        // Rotate loading message every 2.5s
        const interval = setInterval(() => {
            setStage((s) => Math.min(s + 1, STAGES.length - 1));
        }, 2500);

        try {
            const data = await analyzeFile(file);

            // Extract job_id — backend stores it in response or derive from headers
            // We embed it in the response via the pdf_available flag + query approach.
            // The route returns it; we parse it here:
            const id = (data as { job_id?: string }).job_id || "";
            setJobId(id);
            setResult(data);
            setAppState("success");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unexpected error");
            setAppState("error");
        } finally {
            clearInterval(interval);
        }
    }, []);

    return (
        <main className="page">
            <div className="container">
                {/* ── Header ── */}
                <header className="header">
                    <div className="logo-badge">
                        <div className="logo-dot" />
                        Rabbitt AI · Sales Insight Automator
                    </div>
                    <h1>Turn Raw Data into<br />Executive Clarity</h1>
                    <p>
                        Upload a CSV or Excel sales file. Our AI analyses the numbers and
                        delivers a concise executive summary — ready to download as PDF.
                    </p>
                </header>

                {/* ── Upload Card ── */}
                <div className="card">
                    <UploadForm
                        onSubmit={handleSubmit}
                        loading={appState === "loading"}
                    />

                    {appState === "loading" && (
                        <StatusBanner state="loading" message={STAGES[stage]} />
                    )}

                    {appState === "error" && (
                        <StatusBanner state="error" message={error} />
                    )}
                </div>

                {/* ── Result ── */}
                {appState === "success" && result && (
                    <div className="card" style={{ marginTop: 24 }}>
                        <ResultCard result={result} jobId={jobId} />
                    </div>
                )}

                {/* ── Footer ── */}
                <footer className="footer">
                    <p>
                        Built by&nbsp;
                        <a
                            href="https://github.com/hardik3739"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            hardik3739 <ExternalLink size={10} style={{ display: "inline" }} />
                        </a>
                        &nbsp;·&nbsp;
                        <a
                            href="https://github.com/hardik3739/sales-insight-backend/blob/main/README.md"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Docs
                        </a>
                        &nbsp;·&nbsp;
                        <a
                            href={`${process.env.NEXT_PUBLIC_API_URL || "https://sales-insight-backend.onrender.com"}/docs`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            API Swagger
                        </a>
                    </p>
                </footer>
            </div>
        </main>
    );
}
