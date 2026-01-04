import { Database, LucideIcon, Shield, Zap } from "lucide-react";

interface FeatureGrid {
    id: number;
    title: string;
    description: string;
    icon: LucideIcon;
};

const featuresData: FeatureGrid[] = [
    {
        id: 1,
        title: "Lightning Fast",
        description: "Process large Excel files instantly with client-side conversion",
        icon: Zap,
    },
    {
        id: 2,
        title: "Secure & Private",
        description: "Your data never leaves your browser - 100% client-side processing",
        icon: Shield,
    },
    {
        id: 3,
        title: "Advanced Mapping",
        description: "Drag-and-drop reordering with custom data types and manual values",
        icon: Database,
    }
];

export const FeaturesGrid = () => {
    return (
        <div className="grid gap-4 md:grid-cols-3 mt-16">
            {
                featuresData?.map((feature) => {
                    const { icon: Icon } = feature;
                    return (
                        <div
                            key={feature?.id}
                            className="text-center space-y-2 p-6 rounded-lg bg-muted/30"
                        >
                            <div className="p-2 bg-primary/10 rounded-lg w-fit mx-auto">
                                <Icon className="h-6 w-6 text-primary" />
                            </div>
                            <h3 className="font-semibold">{feature?.title}</h3>
                            <p className="text-sm text-muted-foreground">
                                {feature?.description}
                            </p>
                        </div>
                    )
                })
            }
        </div>
    )
}
