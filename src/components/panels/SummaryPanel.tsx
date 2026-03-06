import { BarChart, File, LineChart, TriangleAlert } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ResultCard from "@/components/ResultCard";

import type { SummaryResultsType } from "@/types";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

interface SummaryPanelProps {
  results: SummaryResultsType;
  errors: Error[] | undefined;
}

const SummaryPanel = ({ results, errors }: SummaryPanelProps) => {
  const iconSize = 16;
  const iconClassName = "text-gray-500";

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Summary</CardTitle>
      </CardHeader>
      <CardContent className="h-full">
        {results ? (
          <div className="grid lg:grid-cols-2 lg:grid-rows-2 grid-cols-1 gap-4">
            <ResultCard
              title="Total NMIs"
              icon={() => (
                <LineChart size={iconSize} className={iconClassName} />
              )}
            >
              <p className="text-2xl font-semibold">{results.totalNmis}</p>
            </ResultCard>
            <ResultCard
              title="300 Records Processed"
              icon={() => <File size={iconSize} className={iconClassName} />}
            >
              <p className="text-2xl font-semibold">
                {results.total300Records}
              </p>
            </ResultCard>
            <ResultCard
              title="INSERT Statements"
              icon={() => (
                <BarChart size={iconSize} className={iconClassName} />
              )}
            >
              <p className="text-2xl font-semibold">{results.totalInserts}</p>
            </ResultCard>
            <ResultCard
              title="Errors Detected"
              icon={() => (
                <TriangleAlert size={iconSize} className={iconClassName} />
              )}
              cardClassnameOverride={
                results.totalErrors
                  ? "bg-red-100 border-red-200 shadow-red-200"
                  : ""
              }
            >
              <div className="flex items-end justify-between">
                <p className="text-2xl font-semibold">{results.totalErrors}</p>
                {errors?.length ? (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <p className="text-xs font-light text-gray-500: hover:cursor-pointer">
                        Hover to see details
                      </p>
                    </TooltipTrigger>
                    <TooltipContent>
                      {errors.map((error) => {
                        return <p key={error.name}>{error.message}</p>;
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
