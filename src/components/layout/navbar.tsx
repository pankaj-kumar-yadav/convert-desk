import { Badge } from "@/components/ui/badge"
import { APP_NAME } from "@/constants/app-constants"
import { Database, Zap } from "lucide-react"
import Link from "next/link"

export const Navbar = () => {
    return (
        <header className="border-b bg-background/80 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-6">
                <div className="flex items-center justify-between">
                    <Link href="/">
                        <div className="flex items-center gap-3 cursor-pointer">
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <Database className="h-8 w-8 text-primary" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold">{APP_NAME}</h1>
                                <p className="text-sm text-muted-foreground">Advanced Excel Converter</p>
                            </div>
                        </div>
                    </Link>
                    <Badge variant="secondary" className="gap-1">
                        <Zap className="h-3 w-3" />
                        v2.0
                    </Badge>
                </div>
            </div>
        </header>
    )
}
