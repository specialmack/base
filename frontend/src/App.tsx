import { useState } from "react";
import { API } from "./api/Api.js";

export function App() {
  const [result, setResult] = useState<string | null>(null);

  return (
    <div className="w-screen h-screen flex flex-col gap-2 items-center justify-center">
      <button
        className={"p-2 rounded-2xl bg-gray-700 text-white"}
        onClick={async () => {
          try {
            setResult(await API.pingBackend());
          } catch (error) {
            setResult(error instanceof Error ? error.message : String(error));
          }
        }}
      >
        Ping Backend
      </button>
      {result != null && <p>{result}</p>}
    </div>
  );
}
