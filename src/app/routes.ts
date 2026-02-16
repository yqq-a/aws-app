import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Exercises } from './pages/Exercises';
import { Workouts } from './pages/Workouts';
import { Stats } from './pages/Stats';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'exercises', Component: Exercises },
      { path: 'workouts', Component: Workouts },
      { path: 'stats', Component: Stats },
    ],
  },
]);
