import { useState, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAssignments } from '../../hooks/useAssignments';
import AssignmentForm from './AssignmentForm';
import StudentStatusTable from './StudentStatusTable';
import ClassProgressBar from './ClassProgressBar';
import { format } from 'date-fns';
import { ExternalLink } from 'lucide-react';
import Button from '../common/Button';
import { clsx } from 'clsx';

export default function AdminDashboard() {
  const { currentUser, allUsers } = useAuth();
  const { assignments, submissions, createAssignment, updateAssignment, deleteAssignment } = useAssignments();
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState(null);

  const myAssignments = useMemo(() => {
    return assignments.filter(asg => asg.createdBy === currentUser.id);
  }, [assignments, currentUser.id]);

  const filteredAssignments = useMemo(() => {
    if (!searchQuery) return myAssignments;
    return myAssignments.filter(asg =>
      asg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asg.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [myAssignments, searchQuery]);

  const handleOpenCreate = () => { setEditingAssignment(null); setShowForm(true); };
  const handleOpenEdit = (asg) => { setEditingAssignment(asg); setShowForm(true); };
  const handleDelete = (asgId) => { if (confirm('Are you sure you want to delete this assignment?')) deleteAssignment(asgId); };
  const handleSave = (data) => { if (editingAssignment) updateAssignment(editingAssignment.id, data); else createAssignment({ ...data, createdBy: currentUser.id }); setShowForm(false); };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 md:p-8 shadow-sm border border-neutral-200 dark:border-neutral-700 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 uppercase tracking-wider mb-2">
            Professor Portal
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white">
            Welcome, {currentUser.name}
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Manage assignments, track student submissions, and monitor class completion.
          </p>
        </div>
        <Button onClick={handleOpenCreate} variant="primary" size="lg">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Create Assignment
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-neutral-900 p-4 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700">
        <div className="w-full sm:w-80">
          <input
            type="text"
            placeholder="Search your assignments..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
          />
        </div>
        <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
          Total Created: <span className="font-bold text-neutral-900 dark:text-white">{myAssignments.length}</span> assignments
        </div>
      </div>

      {filteredAssignments.length === 0 ? (
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-12 text-center border border-neutral-200 dark:border-neutral-700">
          <div className="text-4xl mb-3">📝</div>
          <h3 className="text-lg font-semibold text-neutral-700 dark:text-neutral-300">No assignments created yet</h3>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Click "Create Assignment" to get started.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredAssignments.map(asg => {
            const eligibleStudents = allUsers.filter(st => {
              if (st.role !== 'student') return false;
              if (asg.assignedTo === 'all') return true;
              return asg.targetStudents?.includes(st.id);
            });

            const totalEligible = eligibleStudents.length;
            const submittedEligibleCount = eligibleStudents.filter(st => {
              const sub = submissions[asg.id]?.[st.id];
              return sub && sub.status === 'submitted';
            }).length;

            return (
              <div key={asg.id} className="bg-white dark:bg-neutral-900 rounded-2xl p-6 shadow-sm border border-neutral-200 dark:border-neutral-700 space-y-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-xl font-bold text-neutral-900 dark:text-white">{asg.title}</h3>
                      <span className="bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-2.5 py-0.5 rounded-full text-xs font-semibold">
                        {asg.assignedTo === 'all' ? 'All Students' : `${asg.targetStudents?.length || 0} Students`}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-300">{asg.description}</p>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400 pt-1 flex items-center space-x-4">
                      <span>Due: {format(new Date(asg.dueDate), 'PPpp')}</span>
                      <a href={asg.driveLink} target="_blank" rel="noopener noreferrer" className="text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
                        <ExternalLink className="w-3 h-3" /> Drive Folder
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 shrink-0">
                    <Button variant="secondary" size="sm" onClick={() => handleOpenEdit(asg)}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(asg.id)}>Delete</Button>
                  </div>
                </div>

                <ClassProgressBar submittedCount={submittedEligibleCount} totalEligible={totalEligible} />
                <StudentStatusTable assignment={asg} submissions={submissions} students={allUsers} />
              </div>
            );
          })}
        </div>
      )}

      <AssignmentForm
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        onSave={handleSave}
        initialData={editingAssignment}
        students={allUsers}
      />
    </div>
  );
}