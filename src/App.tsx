import { useCallback, useMemo, useState } from "react";
import { Toaster } from "sonner";

import Header from "@/components/Header";
import SqlPanel from "@/components/panels/SqlPanel";
import SummaryPanel from "@/components/panels/SummaryPanel";
import UploadPanel from "@/components/panels/UploadPanel";

import type { ProcessedData, SummaryResultsType } from "./types";
import { TooltipProvider } from "./components/ui/tooltip";

function App() {
  const [processedData, setProcessedData] = useState<ProcessedData | undefined>(
    undefined,
  );
  console.log(processedData);
  const sqlOutput = useMemo(() => {
    if (!processedData?.sqlOutputArray) return [];

    // Since sqlOutput is an string[][], and the generated output needs to have a spacing between each 300 row from the csv
    return processedData.sqlOutputArray.map((group) => group.join("\n"));
  }, [processedData]);

  const summaryResults = useMemo<SummaryResultsType>(() => {
    if (!processedData?.sqlOutputArray) return undefined;

    const nmi200Records = processedData.groupedNem12Records.filter(
      (r) => r.type === "200",
    );
    const total300Records = nmi200Records.reduce(
      (acc, r) => acc + r.intervalData.length,
      0,
    );

    return {
      totalNmis: nmi200Records.length,
      total300Records,
      totalInserts: processedData.sqlOutputArray.flat().length,
      totalErrors: processedData.detectedErrors.length,
    };
  }, [processedData]);

  const handleProcessedData = useCallback((data: ProcessedData) => {
    setProcessedData(data);
  }, []);

  return (
    <TooltipProvider>
      <div className="flex flex-col h-screen bg-gray-100">
        <Header />
        <main className="flex-1 mx-auto px-6 py-6 max-w-7xl w-full lg:overflow-hidden">
          {/* Grid layout: Left column (Upload + Summary), Right column (SQL) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
            {/* Left column */}
            <div className="flex flex-col gap-6 min-h-0">
              {/* Top left - Upload */}
              <UploadPanel handleProcessedData={handleProcessedData} />

              {/* Bottom left - Summary */}
              <div className="flex-1 min-h-0 overflow-hidden">
                <SummaryPanel
                  results={summaryResults}
                  errors={processedData?.detectedErrors}
                />
              </div>
            </div>

            {/* Right column - SQL (full height) */}
            <div className="min-h-0 max-h-256 lg:max-h-screen">
              <SqlPanel sqlOutput={sqlOutput} />
            </div>
          </div>
        </main>
        <Toaster />
      </div>
    </TooltipProvider>
  );
}

export default App;
