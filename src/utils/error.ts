import type { AxiosError } from "axios";

export function getApiErrorMessage(err: unknown, fallback?: string) {
  if (!err) return fallback || "Ocorreu um erro inesperado.";

  if ((err as AxiosError)?.isAxiosError) {
    const axiosErr = err as AxiosError<{ message?: string; error?: string }>;
    return (
      axiosErr.response?.data?.message ||
      axiosErr.response?.data?.error ||
      axiosErr.message ||
      fallback ||
      "Ocorreu um erro na comunicação com o servidor."
    );
  }

  if (err instanceof Error) return err.message;

  return fallback || "Ocorreu um erro desconhecido.";
}
