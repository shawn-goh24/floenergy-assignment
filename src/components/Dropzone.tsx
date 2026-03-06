import { Upload } from "lucide-react";
import { useCallback } from "react";
import {
  useDropzone,
  type DropzoneOptions,
  type FileRejection,
} from "react-dropzone";
import { Button } from "@/components/ui/button";

interface DropzoneProps {
  updateError: (uploadError: string) => void;
  handleFiles: (acceptedFile: File[]) => void;
  opts?: DropzoneOptions;
}

const Dropzone = ({ updateError, handleFiles, opts = {} }: DropzoneProps) => {
  const onDropAccepted = useCallback(
    (acceptedFiles: File[]) => {
      updateError("");
      handleFiles(acceptedFiles);
    },
    [handleFiles, updateError],
  );

  const onDropRejected = useCallback(
    (fileRejections: FileRejection[]) => {
      console.error("onDropRejected", fileRejections);
      updateError(fileRejections[0].errors[0].message);
    },
    [updateError],
  );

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
    ...opts,
  });

  return (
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
      <input {...getInputProps()} data-testid="upload-file-button" />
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
  );
};

export default Dropzone;
