import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Database, FileSpreadsheet, LucideIcon } from "lucide-react"
import Link from "next/link"

export const FeatureCards = () => {
    return (
        <div className="grid gap-6 md:grid-cols-2 mt-16">

            <Card className="glass-card hover-lift group">
                <CardHeader className="pb-4">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                            <FileSpreadsheet className="h-6 w-6 text-primary" />
                        </div>
                        <div className="text-left">
                            <CardTitle className="text-xl">XLSX to JSON Converter</CardTitle>
                            <CardDescription className="text-base">Advanced conversion with custom mapping</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2 text-left">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                            Drag & drop file upload
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                            Real-time Excel preview
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                            Custom key mapping with data types
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                            Manual value insertion
                        </div>
                    </div>
                    <Link href="/xlsx-to-json" className="block">
                        <Button className="w-full h-12 text-lg hover-glow group-hover:shadow-lg transition-all duration-300">
                            Start Converting
                            <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                </CardContent>
            </Card>

            <Card className="glass-card hover-lift group">
                <CardHeader className="pb-4">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                            <Database className="h-6 w-6 text-primary" />
                        </div>
                        <div className="text-left">
                            <CardTitle className="text-xl">Conversion Dashboard</CardTitle>
                            <CardDescription className="text-base">Manage and download your conversions</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2 text-left">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                            View conversion history
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                            Download JSON files
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                            Storage management
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                            Batch operations
                        </div>
                    </div>
                    <Link href="/dashboard" className="block">
                        <Button
                            variant="outline"
                            className="w-full h-12 text-lg hover-glow group-hover:shadow-lg transition-all duration-300 bg-transparent"
                        >
                            Go to Dashboard
                            <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    )
}
