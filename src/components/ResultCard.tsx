import { type ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface ResultCardProps {
  title: string;
  icon: () => ReactNode;
  cardClassnameOverride?: string;
  children: ReactNode;
}

const ResultCard = ({
  title,
  icon,
  cardClassnameOverride = "",
  children,
}: ResultCardProps) => {
  return (
    <Card className={`bg-secondary/30 ${cardClassnameOverride}`}>
      <CardContent className="flex flex-col gap-2">
        <div className="flex justify-between">
          <p className="text-xs text-gray-500">{title}</p>
          {icon()}
        </div>
        {children}
      </CardContent>
    </Card>
  );
};

export default ResultCard;
