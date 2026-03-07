import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";
import { Copy, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SqlStatements from "@/components/SqlStatements";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { BASE_INSERT_STATEMENT } from "@/services/sql/sqlGenerator";
import type { ValueOf } from "@/types";

interface SqlPanelProps {
  sqlOutputArray: string[][] | undefined;
}

const SqlStatementsValue = {
  individual: "individual",
  bulk: "bulk",
} as const;
type SqlStatement = ValueOf<typeof SqlStatementsValue>;

const SqlPanel = ({ sqlOutputArray }: SqlPanelProps) => {
  const [sqlStatementFormat, setSqlStatementFormat] = useState<SqlStatement>(
    SqlStatementsValue.individual,
  );

  /**
   * Formats grouped SQL value rows into executable INSERT statements.
   *
   * Each item in `sqlOutputArray` represents a group of values (typically from a
   * single 300 CSV record group). The output is formatted depending on the
   * selected SQL statement format:
   *
   * - "individual": generates one INSERT statement per row.
   *   Example:
   *   INSERT INTO table VALUES (...);
   *   INSERT INTO table VALUES (...);
   *
   * - "batch": generates a single INSERT statement with multiple value rows.
   *   Example:
   *   INSERT INTO table VALUES (...),
   *   (...),
   *   (...);
   *
   * A blank separation between groups is preserved by returning an array of
   * formatted SQL strings.
   */
  const sqlOutput = useMemo(() => {
    if (!sqlOutputArray) return [];

    const isIndividual = sqlStatementFormat === SqlStatementsValue.individual;
    const individualJoin = `;\n${BASE_INSERT_STATEMENT}`;
    const bulkJoin = ",\n";

    return sqlOutputArray.map(
      (group) =>
        BASE_INSERT_STATEMENT +
        group.join(isIndividual ? individualJoin : bulkJoin) +
        ";",
    );
  }, [sqlOutputArray, sqlStatementFormat]);

  const handleCopyToClipboard = useCallback(async () => {
    try {
      const sqlText = sqlOutput.join("\n\n");
      await navigator.clipboard.writeText(sqlText);
      toast.success("Copied to clipboard", { position: "top-center" });
    } catch (error) {
      console.error("Failed to copy: ", error);
    }
  }, [sqlOutput]);

  return (
    <Card className="h-full">
      <CardHeader className="border-b">
        <CardTitle>Generated SQL</CardTitle>
      </CardHeader>
      <CardContent className="flex h-full overflow-hidden flex-col gap-5">
        {sqlOutput.length ? (
          <>
            <div className="flex gap-3 items-center">
              <Button
                variant={"secondary"}
                size={"sm"}
                className="w-fit hover:cursor-pointer"
                onClick={handleCopyToClipboard}
              >
                <Copy /> Copy to Clipboard
              </Button>
              <Select
                defaultValue="individual"
                onValueChange={(value: "individual" | "bulk") => {
                  setSqlStatementFormat(value);
                }}
              >
                <SelectTrigger className="w-fit hover:cursor-pointer border-gray-300 hover:bg-muted/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="individual">
                      Individual statement
                    </SelectItem>
                    <SelectItem value="bulk">
                      Bulk statement per 300 block
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <SqlStatements sqlOutput={sqlOutput} />
          </>
        ) : (
          <div className="flex flex-col justify-center items-center h-full gap-5">
            <FileText size={48} className="text-gray-400" />
            <p className="text-xs text-gray-400">
              Upload and process a file to see SQL output
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SqlPanel;
