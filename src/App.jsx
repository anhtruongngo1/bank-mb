import { Routes, Route, Navigate } from 'react-router-dom';
import DemoHub from './pages/DemoHub/DemoHub';
import MbDemo from './pages/MbDemo/MbDemo';
import TechDemo from './pages/TechDemo/TechDemo';
import VcbDemo from './pages/VcbDemo/VcbDemo';
import TpDemo from './pages/TpDemo/TpDemo';
import BankAdmin from './pages/BankAdmin/BankAdmin';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<DemoHub />} />
      <Route path="/mb" element={<MbDemo />} />
      <Route path="/tech" element={<TechDemo />} />
      <Route path="/vcb" element={<VcbDemo />} />
      <Route path="/tp" element={<TpDemo />} />
      <Route path="/admin/:bankId" element={<BankAdmin />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
