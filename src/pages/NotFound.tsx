import Button from "@mui/material/Button";

function NotFound() {
  return (
    <main className="grid min-h-full h-screen overflow-hidden place-items-center bg-gray-100 px-6 py-24 sm:py-32 lg:px-8">
      <div className="text-center">
        <p className="text-2xl font-semibold text-black">404 </p>
        <h1 className="mt-4 text-5xl font-semibold text-balance text-zinc-800 sm:text-7xl">
          Página não encontrada!
        </h1>

        <p className="mt-6 text-lg font-medium text-pretty text-gray-400 sm:text-xl">
          Desculpe, não conseguimos encontrar a página que você está procurando.{" "}
        </p>
        {/* <main className="w-full">
        <Navbar />
        <h1>Tela inicio</h1>
      </main> */}

        <div className="mt-10 flex items-center justify-center gap-x-8">
          <Button
            variant="contained"
            href="/dashboard"
            sx={{
              bgcolor: "black",
            }}
          >
            Inicio
          </Button>
        </div>
      </div>
    </main>
  );
}

export default NotFound;
