import { APP_NAME } from "@/constants/app-constants"

export const Footer = () => {
    return (
        <footer className="border-t bg-muted/30 mt-24">
            <div className="container mx-auto px-4 py-8 text-center">
                <p className="text-muted-foreground">
                    &copy; {new Date().getFullYear()} {APP_NAME}. Built with Next.js and shadcn/ui.
                </p>
            </div>
        </footer>
    )
}
