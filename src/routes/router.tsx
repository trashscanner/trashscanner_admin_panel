import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "@/routes/layouts/AppLayout";
import { LoginPage, UsersPage, UserDetailsPage, NotFoundPage } from "@/routes/pages";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <UsersPage /> },
      { path: "users/:userId", element: <UserDetailsPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
]);
