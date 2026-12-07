// app/service/service-details/[slug]/page.tsx
import { Suspense } from 'react';
import ServiceDetailsClient from './ServiceDetailsClient';

export default function ServiceDetailsPage() {
  return (
    <Suspense fallback={<div>Loading service details...</div>}>
      <ServiceDetailsClient />
    </Suspense>
  );
}