import { FeatureCards } from "@/components/features/home-page/feature-cards"
import { FeaturesGrid } from "@/components/features/home-page/features-grid"
import { Badge } from "@/components/ui/badge"
import { Shield } from "lucide-react"

export const HeroSection = () => {
    return (
        <main className="container mx-auto px-4 py-16">
            <div className="text-center space-y-8 max-w-4xl mx-auto">
                <div className="space-y-4">
                    <Badge variant="outline" className="gap-2 px-4 py-2">
                        <Shield className="h-4 w-4" />
                        100% Client-Side Processing
                    </Badge>
                    <h2 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                        Transform Excel Data to JSON
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                        Convert your Excel files to JSON format with advanced customization options, drag-and-drop mapping, and
                        real-time preview.
                    </p>
                </div>

                <FeatureCards />

                <FeaturesGrid />
            </div>
        </main>
    )
}
