import { StorePageContent } from '@/components/store/store-page-content';
import { Suspense } from 'react';


export default function StorePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <StorePageContent />
    </Suspense>
  );
}
