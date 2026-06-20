import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { MainLayout } from "./layouts/MainLayout";
import { AuthorizationPage } from "../pages/AuthorizationPage";
import { RegistrationPage } from "../pages/RegistrationPage";

const router = createBrowserRouter([
  {
    path: "authorization",
    Component: AuthorizationPage,
  },
  {
    path: "registration",
    Component: RegistrationPage,
  },
  {
    path: "",
    Component: MainLayout,
    children: [
      {
        path: "",
      },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
