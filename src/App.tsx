import Header from "./components/Header";

function App() {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="flex-1 bg-blue-200">main</main>
    </div>
  );
}

export default App;
