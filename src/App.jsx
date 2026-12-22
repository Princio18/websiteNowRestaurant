import { lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ToastProvider, DetailProvider, AudioProvider } from './context/ToastContext';
import { Home } from './pages/Home';

// Every route except Home is code-split; the Suspense boundary lives in Layout.
const About = lazy(() => import('./pages/About'));
const Menu = lazy(() => import('./pages/Menu'));
const Room = lazy(() => import('./pages/Room'));
const Contact = lazy(() => import('./pages/Contact'));
const GiftCards = lazy(() => import('./pages/GiftCards'));
const Events = lazy(() => import('./pages/Events'));
const Legal = lazy(() => import('./pages/Legal'));
const Privacy = lazy(() => import('./pages/Privacy'));
const NotFound = lazy(() => import('./pages/NotFound'));

export function App() {
  return (
    <BrowserRouter>
      <AudioProvider>
        <ToastProvider>
          <DetailProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/room" element={<Room />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/gift-cards" element={<GiftCards />} />
                <Route path="/events" element={<Events />} />
                <Route path="/legal" element={<Legal />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </DetailProvider>
        </ToastProvider>
      </AudioProvider>
    </BrowserRouter>
  );
}

export default App;
