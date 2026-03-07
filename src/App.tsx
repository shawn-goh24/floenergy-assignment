import { useCallback, useState } from "react";
import { Toaster } from "sonner";

import Header from "@/components/Header";
import SqlPanel from "@/components/panels/SqlPanel";
import SummaryPanel from "@/components/panels/SummaryPanel";
import UploadPanel from "@/components/panels/UploadPanel";

import type { ProcessedData } from "./types";
import { TooltipProvider } from "./components/ui/tooltip";

function App() {
  const [processedData, setProcessedData] = useState<ProcessedData | undefined>(
    undefined,
  );

  const handleProcessedData = useCallback((data: ProcessedData | undefined) => {
    setProcessedData(data);
  }, []);

  console.log("processedData:", processedData);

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
                <SummaryPanel processedData={processedData} />
              </div>
            </div>

            {/* Right column - SQL (full height) */}
            <div className="min-h-0 max-h-256 lg:max-h-screen">
              <SqlPanel sqlOutputArray={processedData?.sqlOutputArray} />
            </div>
          </div>
        </main>
        <Toaster />
      </div>
    </TooltipProvider>
  );
}

export default App;
