import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

interface SqlStatementsProps {
  sqlOutput: string[];
}

const SqlStatements = ({ sqlOutput }: SqlStatementsProps) => {
  "use no memo";

  const sqlOutputRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: sqlOutput.length,
    getScrollElement: () => sqlOutputRef.current,
    estimateSize: () => 1566,
  });

  const virtualItems = virtualizer.getVirtualItems();

  return (
    <div
      ref={sqlOutputRef}
      className="bg-muted/30 rounded-lg p-4 border border-border flex-1 overflow-auto"
      data-testid="sql-statements"
    >
      <div
        className="relative"
        style={{ height: `${virtualizer.getTotalSize()}px` }}
      >
        <div
          className="absolute top-0 left-0"
          style={{
            transform: `translateY(${virtualItems[0]?.start ?? 0}px)`,
          }}
        >
          {virtualItems.map(({ index, key }) => {
            return (
              <div
                key={key}
                data-index={index}
                ref={virtualizer.measureElement}
              >
                <pre
                  className={`
                            text-xs font-mono text-foreground 
                            whitespace-pre-wrap wrap-break-word 
                            transition-all duration-200
                          `}
                >
                  {sqlOutput[index]}
                </pre>
                <br />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SqlStatements;
