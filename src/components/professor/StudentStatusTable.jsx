import { format } from 'date-fns';
import { clsx } from 'clsx';

export default function StudentStatusTable({ assignment, submissions, students }) {
  const eligibleStudents = students.filter(st => {
    if (st.role !== 'student') return false;
    if (assignment.assignedTo === 'all') return true;
    return assignment.targetStudents?.includes(st.id);
  });

  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3">Student Submission Status</h4>
      <div className="overflow-x-auto border border-neutral-200 dark:border-neutral-700 rounded-xl">
        <table className="min-w-full divide-y divide-neutral-200 dark:divide-neutral-700 text-sm">
          <thead className="bg-neutral-50 dark:bg-neutral-900/50">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-neutral-600 dark:text-neutral-300">Student Name</th>
              <th className="px-4 py-3 text-left font-semibold text-neutral-600 dark:text-neutral-300">Email</th>
              <th className="px-4 py-3 text-left font-semibold text-neutral-600 dark:text-neutral-300">Status</th>
              <th className="px-4 py-3 text-left font-semibold text-neutral-600 dark:text-neutral-300">Submitted At</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
            {eligibleStudents.map(st => {
              const sub = submissions[assignment.id]?.[st.id];
              const isSubmitted = sub && sub.status === 'submitted';
              return (
                <tr key={st.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/50">
                  <td className="px-4 py-3 flex items-center space-x-3">
                    <img src={st.avatar} alt={st.name} className="h-7 w-7 rounded-full object-cover" />
                    <span className="font-medium text-neutral-900 dark:text-white">{st.name}</span>
                  </td>
                  <td className="px-4 py-3 text-neutral-500 dark:text-neutral-400">{st.email}</td>
                  <td className="px-4 py-3">
                    <span className={clsx(
                      'px-2.5 py-1 text-xs font-semibold rounded-full',
                      isSubmitted
                        ? 'bg-success-100 text-success-700 dark:bg-success-900/40 dark:text-success-300'
                        : 'bg-warning-100 text-warning-700 dark:bg-warning-900/40 dark:text-warning-300'
                    )}>
                      {isSubmitted ? 'Submitted' : 'Not Submitted'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-neutral-500 dark:text-neutral-400">
                    {isSubmitted && sub.submittedAt ? format(new Date(sub.submittedAt), 'PPpp') : '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}