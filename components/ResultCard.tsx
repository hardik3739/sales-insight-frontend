"use client";

import { Download, CheckCircle, TrendingUp } from "lucide-react";
import { AnalyzeResult, getPdfUrl } from "@/lib/api";

interface ResultCardProps {
    result: AnalyzeResult;
    jobId: string;
}

function formatValue(key: string, value: unknown): string {
    if (value === null || value === undefined) return "N/A";
    const CURRENCY_KEYS = ["total_revenue", "avg_revenue_per_row", "top_region_revenue"];
    if (CURRENCY_KEYS.includes(key) && typeof value === "number") {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0,
        }).format(value);
    }
    if (typeof value === "number") {
        return new Intl.NumberFormat("en-US").format(value);
    }
    return String(value);
}

const DISPLAY_METRICS: { key: string; label: string; accent?: boolean }[] = [
    { key: "total_revenue", label: "Total Revenue", accent: true },
    { key: "total_units_sold", label: "Units Sold" },
    { key: "top_region", label: "Top Region", accent: true },
    { key: "top_category", label: "Top Category" },
    { key: "cancelled_orders", label: "Cancelled Orders" },
    { key: "row_count", label: "Records Parsed" },
];

export default function ResultCard({ result, jobId }: ResultCardProps) {
    const pdfUrl = getPdfUrl(jobId);

    const handleDownload = () => {
        const a = document.createElement("a");
        a.href = pdfUrl;
        a.download = `${result.filename.replace(/\.[^.]+$/, "")}_report.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    return (
        <div className="result" id="result-section">
            {/* Header */}
            <div className="result-header">
                <div className="result-title">
                    <CheckCircle size={18} style={{ color: "var(--c-success)" }} />
                    Executive Summary
                    <span className="result-badge">AI Generated</span>
                </div>
                <button
                    className="btn-download"
                    id="download-pdf-button"
                    onClick={handleDownload}
                    aria-label="Download PDF report"
                >
                    <Download size={14} />
                    Download PDF
                </button>
            </div>

            {/* Summary narrative */}
            <div className="summary-box" id="summary-text" style={{ paddingLeft: 28 }}>
                {result.summary}
            </div>

            {/* Metrics */}
            <div className="metrics-title">
                <TrendingUp size={12} style={{ display: "inline", marginRight: 6 }} />
                Key Metrics
            </div>
            <div className="metrics-grid" id="metrics-grid">
                {DISPLAY_METRICS.map(({ key, label, accent }) => {
                    const val = result.metrics[key];
                    if (val === undefined || val === null) return null;
                    return (
                        <div className="metric-chip" key={key} id={`metric-${key}`}>
                            <div className="metric-label">{label}</div>
                            <div className={`metric-value ${accent ? "accent" : ""}`}>
                                {formatValue(key, val)}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
