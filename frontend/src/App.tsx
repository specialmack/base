import { useState } from "react";
import { API } from "./api/Api.js";
import { LoadingSpinner } from "./components/generic/LoadingSpinner.js";

export function App() {
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="w-screen h-screen flex flex-col gap-2 items-center justify-center">
      <button
        className={"p-2 rounded-2xl bg-gray-700 text-white"}
        disabled={isLoading}
        onClick={async () => {
          setIsLoading(true);
          try {
            setResult(await API.pingBackend());
          } catch (error) {
            setResult(error instanceof Error ? error.message : String(error));
          } finally {
            setIsLoading(false);
          }
        }}
      >
        Ping Backend
      </button>
      {isLoading ? <LoadingSpinner /> : result != null && <p>{result}</p>}
    </div>
  );
}
