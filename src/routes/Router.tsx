import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import Layout from "../components/Layout";
// import Dashboard from "../pages/Dashboard";
import Ativos from "../pages/Ativos";
import Usuarios from "../pages/Usuarios";
import Solicitacoes from "../pages/Solicitacoes";
import Relatorios from "../pages/Relatorios";
import Login from "../pages/Login";
import PrivateRoute from "./PrivateRoute";
import NotFound from "../pages/NotFound";
import Cadastros from "../pages/Cadastros";
import Dashboard from "../pages/Dashboard";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<PrivateRoute />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/ativos" element={<Ativos />} />
            <Route path="/usuarios" element={<Usuarios />} />
            <Route path="/solicitacoes" element={<Solicitacoes />} />
            <Route path="/relatorios" element={<Relatorios />} />
            <Route path="/cadastros" element={<Cadastros />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
