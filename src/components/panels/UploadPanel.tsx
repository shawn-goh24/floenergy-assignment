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

const UploadPanel = () => {
  const [files, setFiles] = useState<File[] | undefined>(undefined);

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

          console.log("result", result);
        } catch (err) {
          console.log("error", err);
        } finally {
          console.log("finally");
        }
      };
      reader.readAsText(file); // Read file as text
    });
  }, [files]);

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
