import { StorePageContent } from '@/components/store/store-page-content';
import { Suspense } from 'react';


export default function StorePage() {
  return (
    <Suspense fallback={<div className="min-h-screen h-full mx-auto max-w-4 items-center justify-center flex">Loading...</div>}>
      <StorePageContent />
    </Suspense>
  );
}
