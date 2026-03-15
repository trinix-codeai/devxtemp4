import { Outlet, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from './Sidebar';
import { useAuthStore } from '../../stores/authStore';
import type { Portal } from '../../types';
import { Toaster } from 'sonner';

interface PortalLayoutProps {
    requiredPortal: Portal;
}

export default function PortalLayout({ requiredPortal }: PortalLayoutProps) {
    const { isAuthenticated, portal } = useAuthStore();

    if (!isAuthenticated || portal !== requiredPortal) {
        return <Navigate to={`/${requiredPortal}/login`} replace />;
    }

    return (
        <div className="flex h-screen bg-[#F8FAFC] dark:bg-[#060E1A] overflow-hidden">
            <Sidebar />
            <motion.main
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="flex-1 overflow-y-auto"
            >
                <Outlet />
            </motion.main>
            <Toaster richColors position="top-right" />
        </div>
    );
}
