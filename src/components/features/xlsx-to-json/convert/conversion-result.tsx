"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Copy, Download, Eye } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface ConversionResultProps {
    file: File | null;
    convertedData: any[] | null;
}

export const ConversionResult = (props: ConversionResultProps) => {
    const {
        convertedData,
        file,
    } = props;

    const [copied, setCopied] = useState(false);

    const router = useRouter();

    const handleCopyJson = async () => {
        if (!convertedData) return

        try {
            await navigator.clipboard.writeText(JSON.stringify(convertedData, null, 2))
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch (error) {
            alert("Failed to copy to clipboard");
            console.error("Error copying to clipboard:", error);
        }
    }

    const handleDownloadJson = () => {
        if (!convertedData || !file) return

        const dataStr = JSON.stringify(convertedData, null, 2)
        const dataUri = `data:application/json;charset=utf-8,${encodeURIComponent(dataStr)}`
        const downloadLink = document.createElement("a")
        downloadLink.setAttribute("href", dataUri)
        downloadLink.setAttribute("download", `${file.name.replace(".xlsx", "")}.json`)
        document.body.appendChild(downloadLink)
        downloadLink.click()
        document.body.removeChild(downloadLink)
    }

    return (
        <Card className="glass-card">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-green-100 rounded-lg">
                            <Check className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                            <CardTitle className="text-green-800">Conversion Complete</CardTitle>
                            <CardDescription>Successfully converted {convertedData?.length} records</CardDescription>
                        </div>
                    </div>

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCopyJson}
                        className={`gap-2 transition-all duration-200 ${copied ? "bg-green-50 border-green-200 text-green-700" : ""
                            }`}
                    >
                        {copied ? (
                            <>
                                <Check className="h-4 w-4" />
                                Copied!
                            </>
                        ) : (
                            <>
                                <Copy className="h-4 w-4" />
                                Copy JSON
                            </>
                        )}
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="bg-muted/30 p-4 rounded-lg overflow-auto max-h-96 custom-scrollbar">
                    <pre className="text-sm font-mono">{JSON.stringify(convertedData, null, 2)}</pre>
                </div>
            </CardContent>
            <CardContent className="flex justify-between pt-0">
                <Button onClick={handleDownloadJson} className="gap-2 hover-glow">
                    <Download className="h-4 w-4" />
                    Download JSON
                </Button>

                <Button variant="outline" onClick={() => router.push("/dashboard")} className="gap-2">
                    <Eye className="h-4 w-4" />
                    View in Dashboard
                </Button>
            </CardContent>
        </Card>
    )
}
