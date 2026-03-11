"use client";

import { useRef, useState, useCallback, DragEvent, ChangeEvent } from "react";
import { Upload, FileText, X } from "lucide-react";

interface UploadFormProps {
    onSubmit: (file: File) => void;
    loading: boolean;
}

const ALLOWED = [".csv", ".xlsx"];

export default function UploadForm({ onSubmit, loading }: UploadFormProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [file, setFile] = useState<File | null>(null);
    const [dragging, setDragging] = useState(false);

    const accept = (f: File) => {
        const ext = "." + f.name.split(".").pop()?.toLowerCase();
        if (!ALLOWED.includes(ext)) {
            alert("Only .csv and .xlsx files are accepted.");
            return;
        }
        if (f.size > 5 * 1024 * 1024) {
            alert("File exceeds 5 MB limit.");
            return;
        }
        setFile(f);
    };

    const onDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setDragging(false);
        const dropped = e.dataTransfer.files[0];
        if (dropped) accept(dropped);
    }, []);

    const onChange = (e: ChangeEvent<HTMLInputElement>) => {
        const picked = e.target.files?.[0];
        if (picked) accept(picked);
    };

    const clear = (e: React.MouseEvent) => {
        e.stopPropagation();
        setFile(null);
        if (inputRef.current) inputRef.current.value = "";
    };

    const handleSubmit = () => {
        if (file) onSubmit(file);
    };

    return (
        <div>
            {/* Drop zone */}
            <div
                className={`dropzone ${dragging ? "active" : ""} ${file ? "has-file" : ""}`}
                onClick={() => !file && inputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                role="button"
                aria-label="File upload drop zone"
                id="file-drop-zone"
            >
                <div className="dropzone-icon">
                    {file ? <FileText size={24} /> : <Upload size={24} />}
                </div>

                {file ? (
                    <>
                        <div className="dropzone-title">File ready</div>
                        <div className="dropzone-file-name">{file.name}</div>
                        <div className="dropzone-sub" style={{ marginTop: 4 }}>
                            {(file.size / 1024).toFixed(1)} KB
                        </div>
                        <button
                            onClick={clear}
                            aria-label="Remove file"
                            style={{
                                position: "absolute",
                                top: 12,
                                right: 12,
                                background: "rgba(244,63,94,0.12)",
                                border: "1px solid rgba(244,63,94,0.3)",
                                borderRadius: 6,
                                padding: "4px 6px",
                                cursor: "pointer",
                                color: "#f43f5e",
                                display: "flex",
                                alignItems: "center",
                            }}
                        >
                            <X size={14} />
                        </button>
                    </>
                ) : (
                    <>
                        <div className="dropzone-title">Drop your file here</div>
                        <div className="dropzone-sub">
                            or <span style={{ color: "#818cf8" }}>click to browse</span>
                            &nbsp;· CSV or XLSX · max 5 MB
                        </div>
                    </>
                )}

                <input
                    ref={inputRef}
                    type="file"
                    accept=".csv,.xlsx"
                    onChange={onChange}
                    style={{ display: "none" }}
                    id="file-input"
                    aria-label="Sales data file"
                />
            </div>

            {/* Submit */}
            <button
                className="btn-primary"
                id="analyze-button"
                onClick={handleSubmit}
                disabled={!file || loading}
                aria-label="Generate AI summary"
            >
                {loading ? (
                    <>
                        <span className="spinner" aria-hidden="true" />
                        Analysing data…
                    </>
                ) : (
                    <>
                        <Upload size={16} aria-hidden="true" />
                        Generate Executive Summary
                    </>
                )}
            </button>
        </div>
    );
}
