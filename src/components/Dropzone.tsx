import { File, Upload } from "lucide-react";
import { useCallback, useState } from "react";
import { useDropzone, type FileRejection } from "react-dropzone";
import { Button } from "./ui/button";
import { formatBytes } from "@/lib/bytes";

interface DropzoneProps {
  file: File | undefined;
  handleFile: (acceptedFile: File) => void;
}

const Dropzone = ({ file, handleFile }: DropzoneProps) => {
  const [error, setError] = useState("");

  const onDropAccepted = useCallback(
    (acceptedFiles: File[]) => {
      setError("");
      handleFile(acceptedFiles[0]);
    },
    [handleFile],
  );

  const onDropRejected = useCallback((fileRejections: FileRejection[]) => {
    console.log("onDropRejected", fileRejections);
    setError(fileRejections[0].errors[0].message);
  }, []);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDropAccepted,
    onDropRejected,
    noClick: true,
    noKeyboard: true,
    accept: {
      "text/csv": [".csv"],
    },
    maxFiles: 1,
    multiple: false,
  });

  return (
    <div className="flex flex-col gap-2">
      <div
        {...getRootProps()}
        className={`flex flex-col items-center justify-center 
        border-2 border-dashed rounded-xl p-10 
        transition-colors
        gap-3 text-gray-500
        ${
          isDragActive
            ? "border-indigo-500 bg-indigo-50"
            : "border-gray-300 bg-gray-50"
        }`}
      >
        <input {...getInputProps()} />
        <Upload className={`mx-auto mb-4`} size={40} />
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-center">
            Drag and drop your NEM12 CSV file here or click to upload
          </p>
          <p className="text-xs">or</p>
          <Button
            variant={"secondary"}
            onClick={open}
            className="hover:cursor-pointer bg-secondary hover:bg-secondary/80"
          >
            Choose File
          </Button>
        </div>
      </div>
      {error && <p className="text-red-400">{error}</p>}
      {file && (
        <div className="w-full bg-gray-100 flex gap-3 items-center p-3 rounded-lg">
          <File className="text-primary" />
          <div>
            <p className="text-sm text-gray-700">{file.name}</p>
            <p className="text-xs text-gray-500">{formatBytes(file.size)}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dropzone;
