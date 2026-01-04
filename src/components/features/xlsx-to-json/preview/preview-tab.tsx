import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataPreviewTable } from "@/components/ui/data-preview-table"
import { useExcelParser } from "@/hooks/use-excel-parser"
import { Eye } from "lucide-react"

export const PreviewTab = () => {
    const { currentSheet } = useExcelParser();

    return (
        <Card className="glass-card hover-lift">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <Eye className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <CardTitle className="text-lg">Data Preview</CardTitle>
                            <CardDescription>Preview of {currentSheet?.name} worksheet</CardDescription>
                        </div>
                    </div>
                    <Badge variant="outline" className="gap-1">
                        {currentSheet?.data.length} rows
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <DataPreviewTable
                    data={currentSheet?.data ?? []}
                    headers={currentSheet?.headers ?? []}
                />
            </CardContent>
        </Card>
    )
}
