/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NavigationProvider, useNavigation } from './components/Navigation';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import SkinLab from './pages/SkinLab';
import Chat from './pages/Chat';
import Community from './pages/Community';
import Careers from './pages/Careers';
import Contact from './pages/Contact';

function AppContent() {
  const { path } = useNavigation();

  // Route router logic mapping current path to component view
  const renderPage = () => {
    switch (path) {
      case '/':
        return <Home />;
      case '/about':
        return <About />;
      case '/services':
        return <Services />;
      case '/skin-lab':
        return <SkinLab />;
      case '/chat':
        return <Chat />;
      case '/community':
        return <Community />;
      case '/careers':
        return <Careers />;
      case '/contact':
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <Layout>
      {renderPage()}
    </Layout>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
}
