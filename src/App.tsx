/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { PortfolioPage } from './pages/PortfolioPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        {/* Root: Design Technologist — full hybrid view */}
        <Route path="/" element={<PortfolioPage mode="hybrid" />} />

        {/* /dev: Front-End React Developer — engineering-focused view */}
        <Route path="/dev" element={<PortfolioPage mode="dev" />} />

        {/* /design: Digital & Web Designer — creative/branding-focused view */}
        <Route path="/design" element={<PortfolioPage mode="design" />} />

        {/* Fallback: redirect unknown routes to root */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MotionConfig>
  );
}
