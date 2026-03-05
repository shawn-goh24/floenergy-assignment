import { BarChart, File, LineChart, TriangleAlert } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import ResultCard from "../ResultCard";

interface SummaryPanelProps {
  results:
    | {
        totalNmis: number;
        total300Records: number;
        totalInserts: number;
        totalErrors: number;
      }
    | undefined;
}

const SummaryPanel = ({ results }: SummaryPanelProps) => {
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
              count={results.totalNmis}
              icon={() => (
                <LineChart size={iconSize} className={iconClassName} />
              )}
            />
            <ResultCard
              title="300 Records Processed"
              count={results.total300Records}
              icon={() => <File size={iconSize} className={iconClassName} />}
            />
            <ResultCard
              title="INSERT Statements"
              count={results.totalInserts}
              icon={() => (
                <BarChart size={iconSize} className={iconClassName} />
              )}
            />
            <ResultCard
              title="Errors Detected"
              count={results.totalErrors}
              icon={() => (
                <TriangleAlert size={iconSize} className={iconClassName} />
              )}
            />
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
