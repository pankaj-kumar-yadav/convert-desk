import { FileUploadSection } from "@/components/features/xlsx-to-json/file-upload-section"
import MemoryStatus from "@/components/memory-status"

export default function ConverterPage() {
    return (
        <main className="container mx-auto p-4 md:p-8 space-y-8 max-w-7xl">
            <MemoryStatus showNodejsBanner={true} />
            
            <FileUploadSection />
        </main>
    )
}
