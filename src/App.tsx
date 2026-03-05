import { useCallback, useMemo, useState } from "react";
import Header from "./components/Header";
import SqlPanel from "./components/panels/SqlPanel";
import SummaryPanel from "./components/panels/SummaryPanel";
import UploadPanel from "./components/panels/UploadPanel";
import type { ProcessedData } from "./types";
import { Toaster } from "sonner";

function App() {
  const [processedData, setProcessedData] = useState<ProcessedData | undefined>(
    undefined,
  );
  const sqlOutput = useMemo(() => {
    if (!processedData?.sqlOutputArray) return "";

    // Since sqlOutput is an string[][], and the generated output needs to have a spacing between each 300 row from the csv
    return processedData.sqlOutputArray
      .map((group) => group.join("\n"))
      .join("\n\n");
  }, [processedData]);
  const summaryResults = useMemo<
    | {
        totalNmis: number;
        total300Records: number;
        totalInserts: number;
        totalErrors: number;
      }
    | undefined
  >(() => {
    if (!processedData?.sqlOutputArray) return undefined;

    const totalErrors = processedData.detectedErrors.length;
    const totalInserts = processedData.sqlOutputArray.flat().length;
    const totalNmis = processedData.groupedNem12Records.reduce((acc, curr) => {
      if (curr.type === "200") acc++;
      return acc;
    }, 0);
    const total300Records = processedData.groupedNem12Records.reduce(
      (acc, curr) => {
        if (curr.type === "200") {
          acc += curr.intervalData.length;
        }
        return acc;
      },
      0,
    );

    return {
      totalNmis,
      total300Records,
      totalInserts,
      totalErrors,
    };
  }, [processedData]);

  const handleProcessedData = useCallback((data: ProcessedData) => {
    setProcessedData(data);
  }, []);

  return (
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
              <SummaryPanel results={summaryResults} />
            </div>
          </div>

          {/* Right column - SQL (full height) */}
          <div className="min-h-0">
            <SqlPanel sqlOutput={sqlOutput} />
          </div>
        </div>
      </main>
      <Toaster />
    </div>
  );
}

export default App;
