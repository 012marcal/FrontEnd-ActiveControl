import { useEffect, useState } from "react";
import api from "../services/api";
import { initialAtivos } from "../services/initialAtivos";
import { TableAtivos } from "./ativos/_components/table";

function Ativos() {
  return (
    <main>
      <div className="mb-8">
        <h1 className="text-3xl mb-2 text-gray-900">Ativos</h1>
        <h2 className="text-md text-zinc-500">
          Visualize e gerencie a atribuição de responsáveis aos ativos
        </h2>
      </div>

      <TableAtivos />
    </main>
  );
}

export default Ativos;
