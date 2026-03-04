import Dropzone from "./Dropzone";
import { Button } from "./ui/button";

const UploadPanel = () => {
  return (
    <div className="flex flex-col gap-3 bg-white border-2 border-gray-400 rounded-lg p-4">
      <h3 className="">Upload File</h3>
      <div className="flex flex-col gap-6">
        <Dropzone />
        <Button className="hover:cursor-pointer">Process File</Button>
      </div>
    </div>
  );
};

export default UploadPanel;
