const API_BASE =
    process.env.NEXT_PUBLIC_API_URL ||
    "https://sales-insight-backend.onrender.com";

export interface AnalyzeResult {
    status: string;
    summary: string;
    metrics: Record<string, unknown>;
    filename: string;
    pdf_available: boolean;
    job_id?: string;
}

export async function analyzeFile(file: File): Promise<AnalyzeResult> {
    const form = new FormData();
    form.append("file", file);

    const res = await fetch(`${API_BASE}/api/v1/analyze`, {
        method: "POST",
        body: form,
    });

    if (!res.ok) {
        let detail = `Server error (${res.status})`;
        try {
            const err = await res.json();
            detail = err.detail || detail;
        } catch {
            /* ignore */
        }
        throw new Error(detail);
    }

    return res.json() as Promise<AnalyzeResult>;
}

export function getPdfUrl(jobId: string): string {
    return `${API_BASE}/api/v1/analyze/pdf/${jobId}`;
}
