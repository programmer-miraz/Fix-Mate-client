
import React, { Suspense } from 'react';
import Loading from '../loading';
import { requireRole } from '@/lib/core/authorized';

const AdminContent = async ({ children }: { children: React.ReactNode }) => {
    await requireRole("admin")
    return children
};

const Adminlayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <Suspense fallback={<Loading></Loading>}>
            <AdminContent>{children}</AdminContent>
        </Suspense>
    );
};

export default Adminlayout;