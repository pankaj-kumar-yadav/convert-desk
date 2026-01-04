import { ConversionResult } from "@/components/features/xlsx-to-json/convert/conversion-result";
import { ConvertTabCard } from "@/components/features/xlsx-to-json/convert/convert-tab-card";

interface ConvertTabProps {
    file: File | null;
    startRow: number;
    endRow: number | null;
    convertedData: any[] | null;
}

export const ConvertTab = (props: ConvertTabProps) => {
    const { file, startRow, endRow, convertedData } = props;

    return (
        <>
            <ConvertTabCard
                file={file}
                startRow={startRow}
                endRow={endRow}
            />

            <ConversionResult
                file={file}
                convertedData={convertedData}
            />
        </>
    )
}
