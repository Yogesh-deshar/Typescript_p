// import Theamswitch from "./Theam swithc/Theam_switch";
// import { Theamprovider } from "./Theam swithc/themcontex";
// import ComponentA from "./useContext/ComponentA";
// import UseMemo from "./useMemo/UseMemo";

// import { useAuthcontext } from "./Login/auth-context";
// import Home from "./Login/Home";
// import Login from "./Login/Login";
// import Card from "./card/Card";
// import { CardProvider } from "./card/Cardprovider";
// import { Button } from "./components/ui/button";
// import Pratice from "./Shadcn/Pratice";
// import Game from "./MIniGame/Game";
// import MathGame from "./MIniGame/MathGame";
// import Dropdown from "./pra/Dropdown";
// import Firstform from "./MultiStep-form/Firstform";
// import DropdownMenu from "./pra/DropdownMenu";
// import MulitpalDropdownMenu from "./pra/x/MulitpalDropdownMenu";
import AuthProviders from "./Multi-role login/AuthProviders";
import LoginHome from "./Multi-role login/LoginHome";
// import Todo from "./Reduxtoolkit/compontent/Todo";
import { createBrowserRouter, Link, RouterProvider } from "react-router-dom";
import MultiHome from "./Multi-role login/MultiHome";
import ProtectedRouth from "./Multi-role login/ProtectedRouth";
import { Provider } from "react-redux";
import FetchDemo from "./Fetchingdat using redux/FetchDemo";
import fetchstore from "./Fetchingdat using redux/fetchstore";
// import LoginHome from "./Login/LoginHome";
// import Slider from "./Slider";
// import Count from "./Zustand/Count";
function App() {
  // const { isAuth } = useAuthcontext();

  // const menuItems = [
  //   {
  //     label: "File",
  //     submenu: [
  //       { label: "New", onClick: () => alert("New clicked") },
  //       {
  //         label: "Open Recent",
  //         submenu: [
  //           { label: "Project 1", onClick: () => alert("Project 1 clicked") },
  //           { label: "Project 2", onClick: () => alert("Project 2 clicked") },
  //         ],
  //       },
  //       { label: "Exit", onClick: () => alert("Exit clicked") },
  //     ],
  //   },
  //   {
  //     label: "Edit",
  //     submenu: [
  //       { label: "Undo", onClick: () => alert("Undo clicked") },
  //       { label: "Redo", onClick: () => alert("Redo clicked") },
  //     ],
  //   },
  //   {
  //     label: "Help",
  //     onClick: () => alert("Help clicked"),
  //   },
  // ];

  const routes = createBrowserRouter([
    { path: "/", element: <MultiHome /> },
    {
      path: "/protected",
      element: (
        <ProtectedRouth allowroles={["admin"]}>
          <div>protected contain</div>
        </ProtectedRouth>
      ),
    },
  ]);

  return (
    <>
      <Provider store={fetchstore}>
        <FetchDemo />
      </Provider>
      {/* 
      <AuthProviders>
        <RouterProvider router={routes} />
      </AuthProviders> */}

      {/* <Theamprovider>
        <Theamswitch />
      </Theamprovider>

      <ComponentA />
      <UseMemo /> */}
      {/* {isAuth() ? <Home /> : <Login />} */}
      {/* <CardProvider>
        <Card />
      </CardProvider>
      <Button> hi </Button> */}

      {/* <Pratice /> */}

      {/* <Game /> */}
      {/* <MathGame /> */}

      {/* <DropdownMenu items={menuItems} />

      <MulitpalDropdownMenu items={menuItems} />

      <Firstform /> */}
      {/* <Slider /> */}

      {/* <Count /> */}

      {/* <Todo /> */}
    </>
  );
}

export default App;
