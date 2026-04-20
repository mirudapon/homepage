import { useRoutes } from 'react-router-dom';
import { routes } from './routes.tsx';

const Background = () => (
  <div className="bg-animation">
    <div className="gradient-sphere sphere-1"></div>
    <div className="gradient-sphere sphere-2"></div>
    <div className="gradient-sphere sphere-3"></div>
  </div>
);

const Footer = () => (
  <footer className="footer">
    <p>Made with <i className="ti ti-heart-filled" style={{ color: 'var(--pink)' }}></i> by KY</p>
  </footer>
);

function App() {
  const element = useRoutes(routes);
  return (
    <>
      <Background />
      {element}
      <Footer />
    </>
  );
}

export default App;
