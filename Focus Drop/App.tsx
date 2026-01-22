import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import MoodSelection from './pages/MoodSelection';
import Timer from './pages/Timer';
import Backburner from './pages/Backburner';
import Breakdown from './pages/Breakdown';
import StepFocus from './pages/StepFocus';
import BodyDouble from './pages/BodyDouble';
import Shop from './pages/Shop';
import Reward from './pages/Reward';
import AddTask from './pages/AddTask';
import { TaskProvider } from './context/TaskContext';

const App: React.FC = () => {
  return (
    <TaskProvider>
        <HashRouter>
        <Layout>
            <Routes>
            <Route path="/mood" element={<MoodSelection />} />
            <Route path="/" element={<Home />} />
            <Route path="/timer" element={<Timer />} />
            <Route path="/backburner" element={<Backburner />} />
            <Route path="/breakdown" element={<Breakdown />} />
            <Route path="/step" element={<StepFocus />} />
            <Route path="/body-double" element={<BodyDouble />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/reward" element={<Reward />} />
            <Route path="/add-task" element={<AddTask />} />
            <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Layout>
        </HashRouter>
    </TaskProvider>
  );
};

export default App;
