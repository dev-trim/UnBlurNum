import ImageUploader from "./components/ImageUploader";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 p-8">
        <h1 className="text-3x1 font-bold">
          Welcome to Numvision
        </h1>

        <p className="text-zinc-400 mt -2">
          Ai-Powered nums text detection.
        </p>

        <ImageUploader />
      </main>
    </div>
  )
}

export default App