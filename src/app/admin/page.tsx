import type { Metadata } from 'next';
import { AdminDashboardClient } from '../../components/AdminDashboardClient';

export const metadata: Metadata = {
  title: 'Admin Panel | VR AC Technicians',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return (
    <div className="vr-page-enter">
      <AdminDashboardClient />
    </div>
  );
}
