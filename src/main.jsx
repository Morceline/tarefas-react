import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import TasksPage from "./pages/TaskPage.jsx";

{
  /*Inserção do HTML por meio do JS linha 7*/
}
{
  /*Criar e renderizar a aplicaçào react dentro da div "root" linha 6*/
}
const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
  },
  {
    path: 'task',
    element: <TasksPage/>
  }  
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
