// app/service/service-details/[slug]/page.tsx
import { Suspense } from 'react';
import BlogDetails from './BlogDetails';

export default function BlogDetailsPage() {
  return (
    <Suspense fallback={<div>Loading service details...</div>}>
      <BlogDetails />
    </Suspense>
  );
}