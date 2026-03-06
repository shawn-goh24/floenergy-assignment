import { useCallback } from "react";
import { toast } from "sonner";
import { Copy, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SqlStatements from "@/components/SqlStatements";

interface SqlPanelProps {
  sqlOutput: string[];
}

const SqlPanel = ({ sqlOutput }: SqlPanelProps) => {
  const handleCopyToClipboard = useCallback(async () => {
    try {
      const sqlText = sqlOutput.join("\n\n");
      await navigator.clipboard.writeText(sqlText);
      toast.success("Copied to clipboard", { position: "top-center" });
    } catch (error) {
      console.error("Failed to copy: ", error);
    }
  }, [sqlOutput]);

  return (
    <Card className="h-full">
      <CardHeader className="border-b">
        <CardTitle>Generated SQL</CardTitle>
      </CardHeader>
      <CardContent className="flex h-full overflow-hidden flex-col gap-5">
        {sqlOutput.length ? (
          <>
            <Button
              variant={"secondary"}
              size={"sm"}
              className="w-fit hover:cursor-pointer"
              onClick={handleCopyToClipboard}
            >
              <Copy /> Copy to Clipboard
            </Button>
            <SqlStatements sqlOutput={sqlOutput} />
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
