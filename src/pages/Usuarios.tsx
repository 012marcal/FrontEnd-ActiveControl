import { initialUsuarios } from "../services/initialUsuarios";

import { TableUsuarios } from "./usuarios/_components/table";

function Usuarios() {
  return (
    <main>
      <div className="mb-8">
        <h1 className="text-3xl mb-2 text-gray-900">Usuários</h1>
        <h2 className="text-md text-zinc-500">
          Gerencie os usuários e vincule departamentos e cargos
        </h2>
      </div>

      <TableUsuarios data={initialUsuarios} />
    </main>
  );
}

export default Usuarios;
