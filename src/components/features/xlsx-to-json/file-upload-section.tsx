"use client";

import { ConvertTab } from "@/components/features/xlsx-to-json/convert/convert-tab";
import { MappingTab } from "@/components/features/xlsx-to-json/mapping/mapping-tab";
import { PreviewTab } from "@/components/features/xlsx-to-json/preview/preview-tab";
import SheetSelector from "@/components/sheet-selector";
import { FileDropZone } from "@/components/ui/file-drop-zone";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useConversion } from "@/hooks/use-conversion";
import { useExcelParser } from "@/hooks/use-excel-parser";
import { Eye, Settings2, Zap } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export const FileUploadSection = () => {
    const [file, setFile] = useState<File | null>(null)
    const [startRow, setStartRow] = useState<number>(1)
    const [endRow, setEndRow] = useState<number | null>(null)

    const { sheets, currentSheet, isLoading, error, parseFile, selectSheet, reset } = useExcelParser()
    const { convertedData, reset: resetConversion } = useConversion()

    const searchParams = useSearchParams()
    const router = useRouter()

    // Handle sheet persistence
    useEffect(() => {
        const sheetFromUrl = searchParams.get("sheet")
        if (sheetFromUrl && sheets.some((s) => s.name === sheetFromUrl)) {
            selectSheet(sheetFromUrl)
        }
    }, [searchParams, sheets, selectSheet])

    // Reset state when file changes
    useEffect(() => {
        if (file) {
            reset()
            resetConversion()
        }
    }, [file, reset, resetConversion])

    const handleFileUpload = async (uploadedFile: File) => {
        setFile(uploadedFile)
        await parseFile(uploadedFile)
    }

    const handleSheetSelect = (sheetName: string) => {
        selectSheet(sheetName)

        // Update URL
        const params = new URLSearchParams(searchParams.toString())
        params.set("sheet", sheetName)
        router.replace(`/xlsx-to-json?${params.toString()}`, { scroll: false })
    }

    return (
        <>
            {/* File Upload Section */}
            <div className="space-y-6">
                <div className="text-center space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight">Transform Your Excel Data</h2>
                    <p className="text-muted-foreground text-lg">
                        Convert Excel files to JSON with advanced mapping and customization options
                    </p>
                </div>

                <FileDropZone onFileSelect={handleFileUpload} selectedFile={file} />

                {error && <div className="text-center text-destructive">{error}</div>}
            </div>

            {/* Sheet Selection */}
            {file && sheets.length > 0 && (
                <SheetSelector
                    sheets={sheets.map((s) => s.name)}
                    selectedSheet={currentSheet?.name || ""}
                    onSheetChange={handleSheetSelect}
                    fileName={file.name}
                    isLoading={isLoading}
                />
            )}

            {/* Main Content Tabs */}
            {file && currentSheet && (
                <Tabs defaultValue="preview" className="space-y-6">
                    <TabsList className="grid w-full grid-cols-3 lg:w-[400px] mx-auto">
                        <TabsTrigger value="preview" className="gap-2">
                            <Eye className="h-4 w-4" />
                            Preview
                        </TabsTrigger>
                        <TabsTrigger value="mapping" className="gap-2">
                            <Settings2 className="h-4 w-4" />
                            Mapping
                        </TabsTrigger>
                        <TabsTrigger value="convert" className="gap-2">
                            <Zap className="h-4 w-4" />
                            Convert
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="preview" className="space-y-6">
                        <PreviewTab />
                    </TabsContent>

                    <TabsContent value="mapping" className="space-y-6">
                        <MappingTab
                            startRow={startRow}
                            endRow={endRow}
                            setStartRow={setStartRow}
                            setEndRow={setEndRow}
                            currentSheet={currentSheet}
                        />
                    </TabsContent>

                    <TabsContent value="convert" className="space-y-6">
                        <ConvertTab
                            file={file}
                            convertedData={convertedData}
                            startRow={startRow}
                            endRow={endRow}
                        />
                    </TabsContent>
                </Tabs>
            )}
        </>
    )
}
