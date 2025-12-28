import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Landing } from './pages/Landing';
import { Studio } from './pages/Studio';
import { GenerationInterface } from './pages/GenerationInterface';
import { ConvoyApp } from './pages/ConvoyApp';
import { AuditLog } from './pages/AuditLog';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/generating" element={<GenerationInterface />} />
          <Route path="/app/convoy" element={<ConvoyApp />} />
          <Route path="/audit" element={<AuditLog />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
