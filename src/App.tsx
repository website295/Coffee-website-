import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/Layout';
import { ReservationModal } from './components/ReservationModal';
import { ShortlistDrawer } from './components/ShortlistDrawer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { GamesPage } from './pages/GamesPage';
import { ReservationsPage } from './pages/ReservationsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function AppRoutes() {
  const { route } = useApp();

  const renderPage = () => {
    switch (route) {
      case '/menu':
        return <MenuPage />;
      case '/games':
        return <GamesPage />;
      case '/reservations':
        return <ReservationsPage />;
      case '/about':
        return <AboutPage />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <motion.div
          key={route}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
      <ReservationModal />
      <ShortlistDrawer />
    </Layout>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </MotionConfig>
  );
}
