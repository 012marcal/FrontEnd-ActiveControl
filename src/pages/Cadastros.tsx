import { CardsCadastros } from "./cadastros/_components/CardsCadastros";

function Cadastros() {
  return (
    <div className="mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl mb-2 text-gray-900">Cadastros</h1>
        <h2 className="text-md text-zinc-500">
          Selecione um módulo para realizar o cadastro
        </h2>
      </div>

      <div className="flex items-center justify-center min-h-[calc(100vh-340px)]">
        <CardsCadastros />
      </div>
      {/* <main className="w-full">
        <Navbar />
        <h1>Tela inicio</h1>
      </main> */}
    </div>
  );
}

export default Cadastros;
