import { Copy, FileText } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

interface SqlPanelProps {
  sqlOutput: string;
}

const SqlPanel = ({ sqlOutput }: SqlPanelProps) => {
  return (
    <Card className="h-full">
      <CardHeader className="border-b">
        <CardTitle>Generated SQL</CardTitle>
      </CardHeader>
      <CardContent className="flex h-full overflow-hidden flex-col gap-5">
        {sqlOutput ? (
          <>
            <Button
              variant={"secondary"}
              size={"sm"}
              className="w-fit hover:cursor-pointer"
            >
              <Copy /> Copy to Clipboard
            </Button>
            <div className="bg-muted/30 rounded-lg p-4 border border-border flex-1 overflow-auto">
              <pre className="text-xs font-mono text-foreground whitespace-pre-wrap wrap-break-word">
                {/* {SQL_OUTPUT} */}
                {sqlOutput}
              </pre>
            </div>
          </>
        ) : (
          <div className="flex flex-col justify-center items-center h-full gap-5">
            <FileText size={48} className="text-gray-400" />
            <p className="text-xs text-gray-400">
              Upload and process a file to see SQL output
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SqlPanel;
