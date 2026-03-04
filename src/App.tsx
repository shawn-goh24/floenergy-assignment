import Header from "./components/Header";
import SqlPanel from "./components/panels/SqlPanel";
import SummaryPanel from "./components/panels/SummaryPanel";
import UploadPanel from "./components/panels/UploadPanel";

function App() {
  return (
    <div className="flex flex-col lg:h-screen bg-gray-100">
      <Header />
      <main className="flex-1 mx-auto px-6 py-6 max-w-7xl w-full lg:overflow-hidden bg-blue-200">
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
              <SummaryPanel />
            </div>
          </div>

          {/* Right column - SQL (full height) */}
          <div className="min-h-0">
            <SqlPanel />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
