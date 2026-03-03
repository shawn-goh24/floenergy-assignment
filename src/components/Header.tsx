import { Database } from "lucide-react";
import { Badge } from "./ui/badge";

const Header = () => {
  return (
    <div className="flex items-center justify-between h-17 px-6 bg-white">
      <div className="flex items-center gap-4">
        <div className="flex items-center w-fit gap-2">
          <div className="w-fit p-1.5 rounded-md bg-indigo-500">
            <Database color="white" />
          </div>
          <p className="font-bold">Meter Processor</p>
        </div>
        <div className="h-7 border border-gray-300 rounded-2xl" />
        <p className="text-gray-500 font-light">NEM12 File Processor</p>
      </div>
      <Badge>Ready</Badge>
    </div>
  );
};

export default Header;
