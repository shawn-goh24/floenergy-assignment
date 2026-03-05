import { Copy, FileText } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useCallback, useRef } from "react";
import { toast } from "sonner";

interface SqlPanelProps {
  sqlOutput: string;
}

const SqlPanel = ({ sqlOutput }: SqlPanelProps) => {
  const sqlOutputRef = useRef<HTMLPreElement>(null);

  const handleCopyToClipboard = useCallback(async () => {
    if (!sqlOutputRef.current) return;

    try {
      const sqlOutputText = sqlOutputRef.current.innerText;
      await navigator.clipboard.writeText(sqlOutputText);
      toast.success("Copied to clipboard", { position: "top-center" });
    } catch (error) {
      console.error("Failed to copy: ", error);
    }
  }, []);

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
              onClick={handleCopyToClipboard}
            >
              <Copy /> Copy to Clipboard
            </Button>
            <div className="bg-muted/30 rounded-lg p-4 border border-border flex-1 overflow-auto">
              <pre
                ref={sqlOutputRef}
                className="text-xs font-mono text-foreground whitespace-pre-wrap wrap-break-word"
              >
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
