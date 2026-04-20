import Home from './pages/Home.tsx';
import About from './pages/About.tsx';

export const routes = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
];
