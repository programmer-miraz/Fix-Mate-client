import { requireRole } from '@/lib/core/authorized';
import React, { Suspense } from 'react';
import Loading from '../loading';

const Technician = async ({ children }: { children: React.ReactNode }) => {
    await requireRole("technician")
    return children
};

const Adminlayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <Suspense fallback={<Loading></Loading>}>
            <Technician>{children}</Technician>
        </Suspense>
    );
};

export default Adminlayout;