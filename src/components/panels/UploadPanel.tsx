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
import { LoaderIcon } from "lucide-react";
import { delay } from "@/lib/utils";

interface UploadPanelProps {
  handleProcessedData: (processedData: ProcessedData) => void;
}

const UploadPanel = ({ handleProcessedData }: UploadPanelProps) => {
  const [files, setFiles] = useState<File[] | undefined>(undefined);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFiles = useCallback((acceptedFiles: File[]) => {
    setFiles(acceptedFiles);
  }, []);

  const handleProcess = useCallback(() => {
    if (!files) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = async () => {
        // Parse the CSV data after the file is read
        try {
          setIsProcessing(true);
          const result = await processNem12File(file);
          await delay(10000);
          handleProcessedData(result);
        } catch (err) {
          console.log("error", err);
        } finally {
          setIsProcessing(false);
          console.log("finally");
        }
      };
      reader.readAsText(file); // Read file as text
    });
  }, [files, handleProcessedData]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload File</CardTitle>
      </CardHeader>
      <CardContent>
        <Dropzone files={files} handleFiles={handleFiles} />
      </CardContent>
      <CardFooter className="">
        <Button
          type="button"
          className="hover:cursor-pointer w-full"
          disabled={!files || isProcessing}
          onClick={handleProcess}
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
