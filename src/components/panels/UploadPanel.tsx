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
import { parseNem12File } from "@/services/nem12Parser";
import type { GroupedNem12Record, Nem12Record } from "@/services/nem12/types";

const UploadPanel = () => {
  const [files, setFiles] = useState<File[] | undefined>(undefined);
  const [processedData, setProcessedData] = useState<
    | {
        nem12Records: Nem12Record[];
        groupedNem12Records: GroupedNem12Record[];
        detectedErrors: string[];
        sqlOutput: string[];
      }
    | undefined
  >(undefined);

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
          const result = await parseNem12File(file);
          setProcessedData(result);
        } catch (err) {
          console.log("error", err);
        } finally {
          console.log("finally");
        }
      };
      reader.readAsText(file); // Read file as text
    });
  }, [files]);

  console.log("processedData", processedData);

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
          disabled={!files}
          onClick={handleProcess}
        >
          Process File
        </Button>
      </CardFooter>
    </Card>
  );
};

export default UploadPanel;
