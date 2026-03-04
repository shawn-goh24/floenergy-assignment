import { BarChart, File, LineChart, TriangleAlert } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import ResultCard from "../ResultCard";

const SummaryPanel = () => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 lg:grid-rows-2 grid-cols-1 gap-4">
          <ResultCard
            title="Total NMIs"
            count={5}
            icon={() => <LineChart size={16} className="text-gray-500" />}
          />
          <ResultCard
            title="300 Records Processed"
            count={50}
            icon={() => <File size={16} className="text-gray-500" />}
          />
          <ResultCard
            title="INSERT Statements"
            count={50}
            icon={() => <BarChart size={16} className="text-gray-500" />}
          />
          <ResultCard
            title="Errors Detected"
            count={0}
            icon={() => <TriangleAlert size={16} className="text-gray-500" />}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default SummaryPanel;
