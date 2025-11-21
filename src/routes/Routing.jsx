import { createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import ContactPage from "../pages/ContactPage";
import LoginPage from "../pages/LoginPage";
import SignUpPage from "../pages/SignUpPage";
import CreateEmpPage from "../pages/CreateEmpPage";
import AllEmpPage from "../pages/AllEmpPage";
import PrivateRoute from "../privateRoute/PrivateRoute";
import EditEmpPage from "../pages/EditEmpPage";

const myRoutes = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/about",
    element: <AboutPage />,
  },
  {
    path: "/contacts",
    element: <ContactPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignUpPage />,
  },
  {
    path: "/create-emp",
    element: (
      <PrivateRoute>
        <CreateEmpPage />
      </PrivateRoute>
    ),
  },
  {
    path: "/all-emp",
    element: (
      <PrivateRoute>
        <AllEmpPage />
      </PrivateRoute>
    ),
  },
    
    {
      path: "/edit-emp/:id",
      element : <EditEmpPage/>
    }



]);

export default myRoutes;
