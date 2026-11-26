import { useEffect, useState } from "react";

type Status = "loading" | "ok" | "error";

function App() {
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL;

        const response = await fetch(`${apiUrl}/health`);

        if (!response.ok) {
          throw new Error("Health check failed");
        }

        const data = await response.json();

        if (data.api === "ok" && data.database === "ok") {
          setStatus("ok");
          return;
        }

        setStatus("error");
      } catch {
        setStatus("error");
      }
    };

    checkHealth();
  }, []);

  if (status === "loading") {
    return <main>Verificando API...</main>;
  }

  if (status === "error") {
    return <main>Erro ao conectar com a API.</main>;
  }

  return <main>API OK · Banco OK</main>;
}

export default App;