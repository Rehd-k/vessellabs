import { AdminPageHeader, StatusPill } from '../../component/admin/AdminTable';
import { EnquiryStatusEditor } from '../../component/admin/EnquiryStatusEditor';
import { SearchableTable } from '../../component/admin/SearchableTable';
import { formatDate } from '../../component/admin/format';
import { listEnquiries, serializeEnquiry } from '@/lib/commerce/enquiries';
import { isDatabaseConfigured } from '@/prisma/db';

export const dynamic = 'force-dynamic';

export default async function AdminEnquiriesPage() {
  if (!isDatabaseConfigured()) {
    return <AdminPageHeader title="Enquiries" description="DATABASE_URL is required." />;
  }

  const enquiries = (await listEnquiries()).map((row) => serializeEnquiry(row));

  return (
    <>
      <AdminPageHeader
        title="Enquiries"
        description="Contact, demo, and consultation leads persisted alongside Resend notifications."
      />
      <SearchableTable
        columns={['Source', 'Name', 'Company / subject', 'Message', 'Status', 'When']}
        empty="No enquiries yet."
        rows={enquiries.map((enquiry) => ({
          cells: [
            enquiry.source,
            <div key={`${enquiry.id}-name`}>
              <p className="font-medium">{enquiry.name}</p>
              <p className="font-mono text-[11px] text-on-surface-variant">{enquiry.email}</p>
            </div>,
            enquiry.company || enquiry.subject || '—',
            <p key={`${enquiry.id}-msg`} className="max-w-xs text-xs text-on-surface-variant line-clamp-3">
              {enquiry.message || '—'}
            </p>,
            <div key={`${enquiry.id}-status`} className="space-y-2">
              <StatusPill status={enquiry.status} />
              <EnquiryStatusEditor id={enquiry.id} status={enquiry.status} />
            </div>,
            formatDate(enquiry.createdAt),
          ],
          searchText: [
            enquiry.source,
            enquiry.name,
            enquiry.email,
            enquiry.phone,
            enquiry.company,
            enquiry.subject,
            enquiry.productId,
            enquiry.productSlug,
            enquiry.message,
            enquiry.status,
            formatDate(enquiry.createdAt),
          ]
            .filter(Boolean)
            .join(' '),
        }))}
      />
    </>
  );
}
