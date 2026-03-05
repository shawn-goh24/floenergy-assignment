import { useCallback, useState } from "react";
import Dropzone from "../Dropzone";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { processNem12File } from "@/lib/processUtils";
import type { ProcessedData } from "@/types";
import { File, LoaderIcon } from "lucide-react";
import { formatBytes } from "@/lib/bytesUtils";

interface UploadPanelProps {
  handleProcessedData: (processedData: ProcessedData) => void;
}

const UploadPanel = ({ handleProcessedData }: UploadPanelProps) => {
  const [files, setFiles] = useState<File[] | undefined>(undefined);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");

  const handleFiles = useCallback((acceptedFiles: File[]) => {
    setFiles(acceptedFiles);
  }, []);

  const handleProcessing = useCallback(() => {
    if (!files) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = async () => {
        // Parse the CSV data after the file is read
        try {
          setIsProcessing(true);
          const result = await processNem12File(file);
          handleProcessedData(result);
        } catch (err) {
          console.error("error", err);
        } finally {
          setIsProcessing(false);
        }
      };
      reader.readAsText(file); // Read file as text
    });
  }, [files, handleProcessedData]);

  const updateError = useCallback((uploadError: string) => {
    setError(uploadError);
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
          <div className="w-full bg-gray-100 flex gap-3 items-center p-3 rounded-lg">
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
      <CardFooter className="">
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
