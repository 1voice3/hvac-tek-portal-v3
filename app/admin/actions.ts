export async function setMemberStatus(formData: FormData) {
const { supabase } = await requireAdmin();
const id = String(formData.get('id'));
const status = String(formData.get('status'));
if (!['approved', 'pending', 'suspended', 'banned'].includes(status)) return;
const { data, error } = await supabase
.from('profiles')
.update({ status })
.eq('id', id)
.neq('role', 'admin')
.select('id');
if (error) throw new Error(error.message);
if (!data || data.length === 0) {
throw new Error('No rows were updated. The change was likely blocked by row-level security.');
}
revalidatePath('/admin/members');
}
