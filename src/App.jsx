import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/home";
import GetInTouch from "./pages/getInTouch";
import RootLayout from "./layout/rootLayout/RootLayout";
import SignUp from "./pages/auth/registration";
import Login from "./pages/auth/login";
import Expertise from "./pages/expertise";
import WelcomeToOurWorld from "./pages/welcomeToOurWorld";
import DeliveryInformation from "./pages/deliveryInformation";
import Warranty from "./pages/warranty";
import ReturnAndRefunds from "./pages/returns&refunds";
import PrivacyPolicy from "./pages/privacy&Policy";
import TermsAndCondition from "./pages/terms&condition";
import CancellationPolicy from "./pages/cancellationPolicy";

const App = () => {
  const router = createBrowserRouter([
    {
      element: <RootLayout />,
      children: [
        {
          path: "/",
          index: true,
          element: <Home />,
        },
        {
          path: "/get-in-touch",
          element: <GetInTouch />,
        },
        {
          path: "/registration",
          element: <SignUp />,
        },
        {
          path: "/login",
          element: <Login />,
        },
        {
          path: "/expertise",
          element: <Expertise />,
        },
        {
          path: "/weclome-to-our-world",
          element: <WelcomeToOurWorld />,
        },
        {
          path: "/delivery-information",
          element: <DeliveryInformation />,
        },
        {
          path: "/warranty",
          element: <Warranty />,
        },
        
        {
          path: "/returns&refunds",
          element: <ReturnAndRefunds />,
        },
        {
          path: "/privacy-policy",
          element: <PrivacyPolicy />,
        },
        {
          path: "/terms-and-condition",
          element: <TermsAndCondition />,
        },
        {
          path: "/cancellation-policy",
          element: <CancellationPolicy />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
