import { Copy } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

const SQL_OUTPUT = `-- Generated SQL INSERT statements for meter_readings table 
-- Source file: docker-compose.yml 
-- Generated at: 2026-03-04T06:41:41.485Z 
            
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522891', '2026-02-28T16:00:00.000Z', 3.574, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522891', '2026-03-01T16:30:00.000Z', 2.506, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522891', '2026-03-02T17:00:00.000Z', 1.738, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522891', '2026-03-03T17:30:00.000Z', 4.364, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522891', '2026-03-04T18:00:00.000Z', 2.424, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522891', '2026-03-05T18:30:00.000Z', 5.775, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522891', '2026-03-06T19:00:00.000Z', 4.975, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522891', '2026-03-07T19:30:00.000Z', 3.289, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522891', '2026-03-08T20:00:00.000Z', 1.273, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522891', '2026-03-09T20:30:00.000Z', 4.607, 'A');

INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522892', '2026-02-28T16:00:00.000Z', 5.645, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522892', '2026-03-01T16:30:00.000Z', 1.877, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522892', '2026-03-02T17:00:00.000Z', 4.902, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522892', '2026-03-03T17:30:00.000Z', 2.649, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522892', '2026-03-04T18:00:00.000Z', 5.134, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522892', '2026-03-05T18:30:00.000Z', 2.501, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522892', '2026-03-06T19:00:00.000Z', 3.884, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522892', '2026-03-07T19:30:00.000Z', 5.264, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522892', '2026-03-08T20:00:00.000Z', 1.618, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522892', '2026-03-09T20:30:00.000Z', 3.060, 'A');

INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522893', '2026-02-28T16:00:00.000Z', 5.631, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522893', '2026-03-01T16:30:00.000Z', 4.300, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522893', '2026-03-02T17:00:00.000Z', 4.818, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522893', '2026-03-03T17:30:00.000Z', 2.372, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522893', '2026-03-04T18:00:00.000Z', 5.472, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522893', '2026-03-05T18:30:00.000Z', 3.184, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522893', '2026-03-06T19:00:00.000Z', 3.559, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522893', '2026-03-07T19:30:00.000Z', 4.941, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522893', '2026-03-08T20:00:00.000Z', 2.843, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522893', '2026-03-09T20:30:00.000Z', 4.097, 'A');

INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522894', '2026-02-28T16:00:00.000Z', 4.192, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522894', '2026-03-01T16:30:00.000Z', 5.039, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522894', '2026-03-02T17:00:00.000Z', 4.760, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522894', '2026-03-03T17:30:00.000Z', 5.684, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522894', '2026-03-04T18:00:00.000Z', 3.347, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522894', '2026-03-05T18:30:00.000Z', 1.738, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522894', '2026-03-06T19:00:00.000Z', 5.891, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522894', '2026-03-07T19:30:00.000Z', 3.652, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522894', '2026-03-08T20:00:00.000Z', 5.733, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522894', '2026-03-09T20:30:00.000Z', 1.522, 'A');

INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522895', '2026-02-28T16:00:00.000Z', 5.243, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522895', '2026-03-01T16:30:00.000Z', 1.508, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522895', '2026-03-02T17:00:00.000Z', 2.230, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522895', '2026-03-03T17:30:00.000Z', 3.621, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522895', '2026-03-04T18:00:00.000Z', 2.486, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522895', '2026-03-05T18:30:00.000Z', 4.361, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522895', '2026-03-06T19:00:00.000Z', 3.527, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522895', '2026-03-07T19:30:00.000Z', 1.035, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522895', '2026-03-08T20:00:00.000Z', 3.838, 'A');
INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('6305522895', '2026-03-09T20:30:00.000Z', 2.269, 'A');
`;

const SqlPanel = () => {
  return (
    <Card className="h-full">
      <CardHeader className="border-b">
        <CardTitle>Generated SQL</CardTitle>
      </CardHeader>
      <CardContent className="flex h-full overflow-hidden flex-col gap-5">
        <Button
          variant={"secondary"}
          size={"sm"}
          className="w-fit hover:cursor-pointer"
        >
          <Copy /> Copy to Clipboard
        </Button>
        <div className="bg-muted/30 rounded-lg p-4 border border-border flex-1 overflow-auto">
          <pre className="text-xs font-mono text-foreground whitespace-pre-wrap wrap-break-word">
            {SQL_OUTPUT}
          </pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default SqlPanel;
