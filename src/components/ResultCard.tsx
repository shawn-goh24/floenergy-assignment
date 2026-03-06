import { type ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface ResultCardProps {
  title: string;
  count: number;
  icon: () => ReactNode;
}

const ResultCard = ({ title, count, icon }: ResultCardProps) => {
  return (
    <Card className="bg-secondary/30">
      <CardContent className="flex flex-col gap-2">
        <div className="flex justify-between">
          <p className="text-xs text-gray-500">{title}</p>
          {icon()}
        </div>
        <p className="text-2xl font-semibold">{count}</p>
      </CardContent>
    </Card>
  );
};

export default ResultCard;
