import { RouterProvider } from "react-router";
import { Toaster } from "sonner";
import router from "./lib/routes";

const App = () => {
  return (
    <>
      <Toaster
        richColors
        toastOptions={{
          style: {
            fontFamily: "DM Sans",
          },
        }}
      />
      <RouterProvider router={router} />
    </>
  );
};

export default App;
