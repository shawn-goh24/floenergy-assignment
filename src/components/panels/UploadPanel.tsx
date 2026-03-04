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

const UploadPanel = () => {
  const [file, setFile] = useState<File | undefined>(undefined);

  const handleFile = useCallback((acceptedFile: File) => {
    setFile(acceptedFile);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload File</CardTitle>
      </CardHeader>
      <CardContent>
        <Dropzone file={file} handleFile={handleFile} />
      </CardContent>
      <CardFooter className="">
        <Button className="hover:cursor-pointer w-full" disabled={!file}>
          Process File
        </Button>
      </CardFooter>
    </Card>
  );
};

export default UploadPanel;
