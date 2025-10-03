import { createBrowserRouter } from "react-router-dom";
import Ex1 from "../pages/Ex1";
import Ex2 from "../pages/Ex2";
import Ex3 from "../pages/Ex3";
import Account from "../pages/Account";
import PrivateRouter from "../components/PrivateRouter";
import Login from "../pages/Login";
import Teams from "../components/Teams";
import TeamsIndex from "../components/TeamsIndex";
import Team from "../components/Team";
import { Suspense } from "react";
import Loading from "../components/Loading";
import LazyLoad from "../components/LazyLoad";

export const router = createBrowserRouter([
    {
        path: "/product/:id",
        element: <Ex1></Ex1>
    },
    {
        path: "/student/:name",
        element: <Ex2></Ex2>
    },
    {
        path:"/student",
        element: <Ex3></Ex3>
    },
    {
        path: "/account",
        element : <PrivateRouter></PrivateRouter>,
        children : [
            {
                index : true,
                element : <Account></Account>
            }
        ]
    },
    {
        path:"/login",
        element:<Login></Login>
    },
    {
    path: "/teams",
    element: <Teams />,
    children: [
      {
        index: true, 
        element: <TeamsIndex />,
      },
      {
        path: ":teamId", 
        element: <Team />,
      },
    ],
    },
    {
    path: "/lazy",
    element: (
      <Suspense fallback={<Loading />}>
        <LazyLoad />
      </Suspense>
    ),
  },
])