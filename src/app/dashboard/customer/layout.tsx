import { requireRole } from '@/lib/core/authorized';
import React, { Suspense } from 'react';
import Loading from '../loading';

const Customer = async ({ children }: { children: React.ReactNode }) => {
    await requireRole("customer")
    return children
};

const Adminlayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <Suspense fallback={<Loading></Loading>}>
            <Customer>{children}</Customer>
        </Suspense>
    );
};

export default Adminlayout;