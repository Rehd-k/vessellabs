import { AdminShell } from '../component/admin/AdminShell';

export const metadata = {
  title: 'Admin , Vessel',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
