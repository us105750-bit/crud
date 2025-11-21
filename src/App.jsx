import React from 'react';
import { RouterProvider } from 'react-router-dom';
import myRoutes from "./routes/Routing"; 
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <>
      <RouterProvider router={myRoutes} />
      <Toaster />
    </>
  );
};

export default App;
