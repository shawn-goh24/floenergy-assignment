import { useCallback, useState } from "react";
import { File, LoaderIcon } from "lucide-react";

import Dropzone from "@/components/Dropzone";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { processNem12File } from "@/services/processing";
import { formatBytes } from "@/lib/bytesUtils";
import type { ProcessedData } from "@/types";
import { toast } from "sonner";

interface UploadPanelProps {
  handleProcessedData: (processedData: ProcessedData | undefined) => void;
}

const UploadPanel = ({ handleProcessedData }: UploadPanelProps) => {
  const [files, setFiles] = useState<File[] | undefined>(undefined);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");

  const handleFiles = useCallback((acceptedFiles: File[]) => {
    setFiles(acceptedFiles);
  }, []);

  const handleProcessing = useCallback(async () => {
    if (!files) return;

    try {
      setIsProcessing(true);
      for (const file of files) {
        const result = await processNem12File(file);
        handleProcessedData(result);
      }
    } catch (error) {
      console.error("error", error);
    } finally {
      setIsProcessing(false);
      toast.success("Processing completed", { position: "top-center" });
      setFiles(undefined);
    }
  }, [files, handleProcessedData]);

  const updateError = useCallback((uploadError: string) => {
    setError(uploadError);
    setFiles(undefined);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload File</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <Dropzone updateError={updateError} handleFiles={handleFiles} />
        {error && <p className="text-red-400">{error}</p>}
        {files && (
          <div
            className="w-full bg-gray-100 flex gap-3 items-center p-3 rounded-lg"
            data-testid="file-uploaded"
          >
            <File className="text-primary" />
            {files.map((file) => (
              <div key={file.name}>
                <p className="text-sm text-gray-700">{file.name}</p>
                <p className="text-xs text-gray-500">
                  {formatBytes(file.size)}
                </p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button
          type="button"
          className="hover:cursor-pointer w-full"
          disabled={!files || isProcessing}
          onClick={handleProcessing}
        >
          {isProcessing ? (
            <>
              <LoaderIcon size={16} className="animate-spin" />
              Processing
            </>
          ) : (
            "Process File"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default UploadPanel;
