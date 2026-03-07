import { BarChart, File, LineChart, TriangleAlert } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ResultCard from "@/components/ResultCard";

import type { ProcessedData, SummaryResultsType } from "@/types";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { useMemo } from "react";
import { Badge } from "../ui/badge";

interface SummaryPanelProps {
  processedData: ProcessedData | undefined;
}

const SummaryPanel = ({ processedData }: SummaryPanelProps) => {
  const iconSize = 16;
  const iconClassName = "text-gray-500";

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

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <p>Summary</p>
          {summaryResults && <Badge>{processedData?.fileName}</Badge>}
        </CardTitle>
      </CardHeader>
      <CardContent className="h-full">
        {summaryResults ? (
          <div className="grid lg:grid-cols-2 lg:grid-rows-2 grid-cols-1 gap-4">
            {/* Total NMIs */}
            <ResultCard
              title="Total NMIs"
              icon={() => (
                <LineChart size={iconSize} className={iconClassName} />
              )}
            >
              <p className="text-2xl font-semibold">
                {summaryResults.totalNmis}
              </p>
            </ResultCard>

            {/* Total 300 Records Processed */}
            <ResultCard
              title="300 Records Processed"
              icon={() => <File size={iconSize} className={iconClassName} />}
            >
              <p className="text-2xl font-semibold">
                {summaryResults.total300Records}
              </p>
            </ResultCard>

            {/* Total INSERT Statements */}
            <ResultCard
              title="INSERT Statements"
              icon={() => (
                <BarChart size={iconSize} className={iconClassName} />
              )}
            >
              <p className="text-2xl font-semibold">
                {summaryResults.totalInserts}
              </p>
            </ResultCard>

            {/* Total errors detected */}
            <ResultCard
              title="Errors Detected"
              icon={() => (
                <TriangleAlert size={iconSize} className={iconClassName} />
              )}
              cardClassnameOverride={
                summaryResults.totalErrors
                  ? "bg-red-100 border-red-200 shadow-red-200"
                  : ""
              }
            >
              <div className="flex items-end justify-between">
                <p className="text-2xl font-semibold">
                  {summaryResults.totalErrors}
                </p>
                {processedData?.detectedErrors.length ? (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <p className="text-xs font-light text-gray-500: hover:cursor-pointer">
                        Hover to see details
                      </p>
                    </TooltipTrigger>
                    <TooltipContent>
                      {processedData?.detectedErrors.map((error) => {
                        return <p key={error.rowErrorIndex}>{error.message}</p>;
                      })}
                    </TooltipContent>
                  </Tooltip>
                ) : null}
              </div>
            </ResultCard>
          </div>
        ) : (
          <div className="flex flex-col justify-center items-center h-full gap-5">
            <BarChart size={48} className="text-gray-400" />
            <p className="text-xs text-gray-400">
              Upload and process a file to see summary metrics
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SummaryPanel;
