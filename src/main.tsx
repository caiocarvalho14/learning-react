import './index.css'
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import DefaultLayout from "./DefaultLayout";

const root = document.getElementById("root");

import { pages } from './libs/routes';

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      {pages.map((m) => (
        <Route element={<DefaultLayout title={m.displayName} />}>
          <Route path={`${m.url}`} element={m.component} />
        </Route>
      ))}

      <Route path="*" element={<div>404</div>} />
    </Routes>
  </BrowserRouter>,
);
