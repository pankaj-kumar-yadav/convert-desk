import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useConversion } from "@/hooks/use-conversion"
import { useExcelParser } from "@/hooks/use-excel-parser"
import { useMappings } from "@/hooks/use-mappings"
import { StorageService } from "@/services/storage-service"
import { FileJson, Zap } from "lucide-react"

interface ConvertTabCardProps {
    file: File | null;
    startRow: number;
    endRow: number | null;
}

export const ConvertTabCard = (props: ConvertTabCardProps) => {
    const { file, startRow, endRow } = props;

    const { currentSheet } = useExcelParser()

    const { isConverting, convert, reset: resetConversion } = useConversion()

    const { mappings } = useMappings()

    const handleConvert = async () => {
        if (!currentSheet || !file) return

        try {
            await convert(currentSheet.data, { startRow, endRow, mappings }, file.name, currentSheet.name)
        } catch (error) {
            alert(error instanceof Error ? error.message : "Conversion failed")
        }
    }

    return (
        <Card className="glass-card">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <Zap className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <CardTitle>Convert to JSON</CardTitle>
                            <CardDescription>Transform your Excel data using the configured mappings</CardDescription>
                        </div>
                    </div>
                    <Badge variant="outline" className="gap-1">
                        Storage: {StorageService.getStorageSize()} MB
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <Button
                    onClick={handleConvert}
                    disabled={mappings.length === 0 || isConverting}
                    className="w-full h-12 text-lg hover-glow"
                    size="lg"
                >
                    <FileJson className="h-5 w-5 mr-2" />
                    {isConverting ? "Converting..." : "Convert to JSON"}
                </Button>
            </CardContent>
        </Card>
    )
}
