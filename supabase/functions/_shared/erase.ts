import type { AdminClient } from './supabase.ts';

const BUCKET = 'job-files';

/**
 * GDPR erasure: deletes the customer's files and login, and anonymises their job records.
 * Payment amounts and dates are kept because accounting law may require them.
 * Returns the number of jobs that were anonymised.
 */
export async function eraseCustomer(admin: AdminClient, userId: string, actorId: string): Promise<number> {
  const { data: jobs, error: jobsError } = await admin.from('jobs').select('id').eq('user_id', userId);
  if (jobsError) throw jobsError;
  const jobIds = (jobs ?? []).map((job) => job.id as string);

  if (jobIds.length > 0) {
    const { data: files } = await admin.from('job_files').select('storage_path').in('job_id', jobIds);
    const paths = (files ?? []).map((file) => file.storage_path as string);
    for (let i = 0; i < paths.length; i += 100) {
      const { error } = await admin.storage.from(BUCKET).remove(paths.slice(i, i + 100));
      if (error) throw error;
    }
    await admin.from('job_files').delete().in('job_id', jobIds);
    await admin.from('job_messages').delete().in('job_id', jobIds);
    const { error: anonymiseError } = await admin
      .from('jobs')
      .update({
        customer_first_name: 'Deleted',
        customer_last_name: 'customer',
        customer_email: 'deleted@invalid',
        customer_phone: null,
        company_name: null,
        vehicle_vin: 'DELETED',
        service_comments: null,
        ecu_identification_numbers: null,
        files_deleted_at: new Date().toISOString(),
      })
      .in('id', jobIds);
    if (anonymiseError) throw anonymiseError;
    await admin.from('job_events').insert(jobIds.map((id) => ({ job_id: id, actor_id: actorId, action: 'customer_data_deleted', details: {} })));
  }

  const { error: deleteError } = await admin.auth.admin.deleteUser(userId);
  if (deleteError) throw deleteError;
  return jobIds.length;
}
