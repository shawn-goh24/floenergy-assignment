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
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload File</CardTitle>
      </CardHeader>
      <CardContent>
        <Dropzone />
      </CardContent>
      <CardFooter className="">
        <Button className="hover:cursor-pointer w-full">Process File</Button>
      </CardFooter>
    </Card>
  );
};

export default UploadPanel;
