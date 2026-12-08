import { BrandSpinner } from './component/BrandSpinner';

export default function Loading() {
  return (
    <div className="flex min-h-[100svh] items-center justify-center bg-[#071725]">
      <BrandSpinner size={88} tone="light" label="Loading Vessel" />
    </div>
  );
}
