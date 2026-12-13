import './index.css'
import ReactDOM, { type Container } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import DefaultLayout from "./DefaultLayout";

const root: Container = document.getElementById("root")!;

import { pages } from './libs/routes';
import NotFound from './assets/pages/NotFound';

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      {pages.map((m) => (
        <Route element={<DefaultLayout title={m.pageTitle} />}>
          <Route path={`${m.url}`} element={m.component} />
        </Route>
      ))}

      <Route path='' element={<Navigate to={'/home'} replace/>} />
      <Route path="*" element={<NotFound/>} />
    </Routes>
  </BrowserRouter>,
);
