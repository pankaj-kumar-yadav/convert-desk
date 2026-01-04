import AdvancedSettings from "@/components/advanced-settings";
import KeyMapping from "@/components/kpi-mapping";
import { useMappings } from "@/hooks/use-mappings";
import { Dispatch, SetStateAction } from "react";

interface MappingTabProps {
    startRow: number;
    endRow: number | null;
    setStartRow: Dispatch<SetStateAction<number>>
    setEndRow: Dispatch<SetStateAction<number | null>>
    currentSheet: any
}

export const MappingTab = (props: MappingTabProps) => {
    const { startRow, endRow, setStartRow, setEndRow, currentSheet } = props;

    const { mappings, setMappingsDirectly } = useMappings()

    return (
        <>
            <AdvancedSettings
                startRow={startRow}
                endRow={endRow}
                onStartRowChange={setStartRow}
                onEndRowChange={setEndRow}
                totalRows={currentSheet.data.length}
            />

            <KeyMapping
                columns={currentSheet.headers}
                mappings={mappings}
                onMappingsChange={setMappingsDirectly}
            />
        </>
    )
}
