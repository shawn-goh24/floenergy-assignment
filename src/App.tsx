import Header from "./components/Header";
import SqlPanel from "./components/panels/SqlPanel";
import SummaryPanel from "./components/panels/SummaryPanel";
import UploadPanel from "./components/panels/UploadPanel";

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

function App() {
  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <Header />
      <main className="flex-1 mx-auto px-6 py-6 max-w-7xl w-full lg:overflow-hidden">
        {/* Grid layout: Left column (Upload + Summary), Right column (SQL) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
          {/* Left column */}
          <div className="flex flex-col gap-6 min-h-0">
            {/* Top left - Upload */}
            <UploadPanel />
            {/* <div className="bg-red-100"> */}
            {/**shrink-0 */}
            {/* Upload File
            </div> */}

            {/* Bottom left - Summary */}
            <div className="flex-1 min-h-0 overflow-hidden">
              <SummaryPanel results={""} />
            </div>
          </div>

          {/* Right column - SQL (full height) */}
          <div className="min-h-0">
            <SqlPanel sqlOutput={""} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
