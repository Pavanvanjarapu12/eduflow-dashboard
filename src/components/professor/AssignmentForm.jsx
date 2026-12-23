import { useState, useEffect } from 'react';
import { clsx } from 'clsx';
import { format } from 'date-fns';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Input from '../common/Input';

export default function AssignmentForm({ isOpen, onClose, onSave, initialData, students }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [driveLink, setDriveLink] = useState('');
  const [submissionType, setSubmissionType] = useState('individual');
  const [assignedTo, setAssignedTo] = useState('all');
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      setDueDate(initialData.dueDate ? format(new Date(initialData.dueDate), "yyyy-MM-dd'T'HH:mm") : '');
      setDriveLink(initialData.driveLink || '');
      setSubmissionType(initialData.submissionType || 'individual');
      setAssignedTo(initialData.assignedTo || 'all');
      setSelectedStudents(initialData.targetStudents || []);
    } else {
      setTitle('');
      setDescription('');
      setDueDate('');
      setDriveLink('');
      setSubmissionType('individual');
      setAssignedTo('all');
      setSelectedStudents([]);
    }
    setErrors({});
    setIsSubmitting(false);
  }, [initialData, isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    if (!description.trim()) newErrors.description = 'Description is required';
    if (!dueDate) newErrors.dueDate = 'Due date is required';
    else if (new Date(dueDate) < new Date()) newErrors.dueDate = 'Due date must be in the future';
    if (driveLink && !/^https?:\/\/.+/.test(driveLink)) newErrors.driveLink = 'Must be a valid URL';
    if (assignedTo === 'selected' && selectedStudents.length === 0) {
      newErrors.students = 'Please select at least one student';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await onSave({
        title: title.trim(),
        description: description.trim(),
        dueDate: new Date(dueDate).toISOString(),
        driveLink: driveLink.trim() || '',
        submissionType,
        assignedTo,
        targetStudents: assignedTo === 'selected' ? selectedStudents : [],
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const studentUsers = students.filter(s => s.role === 'student');

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Assignment' : 'Create Assignment'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Title *"
          placeholder="e.g., AVL Trees Implementation"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={errors.title}
        />

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
            Description *
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className={clsx(
              'w-full px-3.5 py-2.5 text-sm bg-white dark:bg-neutral-900 border rounded-xl transition-colors',
              'placeholder:text-neutral-400 dark:placeholder:text-neutral-500',
              'focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500',
              errors.description
                ? 'border-danger-500 focus:border-danger-500 focus:ring-danger-500/20'
                : 'border-neutral-200 dark:border-neutral-700'
            )}
            placeholder="Describe the assignment requirements..."
          />
          {errors.description && <p className="mt-1.5 text-sm text-danger-600 dark:text-danger-400">{errors.description}</p>}
        </div>

        <Input
          label="Due Date & Time *"
          type="datetime-local"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          error={errors.dueDate}
        />

        <Input
          label="OneDrive Link"
          type="url"
          placeholder="https://onedrive.live.com/..."
          value={driveLink}
          onChange={(e) => setDriveLink(e.target.value)}
          error={errors.driveLink}
        />

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3">
            Submission Type *
          </label>
          <div className="grid grid-cols-2 gap-3">
            {['individual', 'group'].map(type => (
              <button
                key={type}
                type="button"
                onClick={() => setSubmissionType(type)}
                className={clsx(
                  'p-4 rounded-xl border-2 transition-all duration-200 text-left flex items-center gap-3',
                  submissionType === type
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600'
                )}
              >
                <input
                  type="radio"
                  name="submissionType"
                  value={type}
                  checked={submissionType === type}
                  className="sr-only"
                />
                <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center', submissionType === type ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600' : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500')}>
                  {type === 'individual' ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                  )}
                </div>
                <div>
                  <div className="font-medium text-neutral-900 dark:text-white capitalize">{type}</div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {type === 'individual' ? 'Each student submits individually' : 'One submission per group'}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3">
            Assign To *
          </label>
          <div className="grid grid-cols-2 gap-3">
            {['all', 'selected'].map(type => (
              <button
                key={type}
                type="button"
                onClick={() => setAssignedTo(type)}
                className={clsx(
                  'p-4 rounded-xl border-2 transition-all duration-200 text-left flex items-center gap-3',
                  assignedTo === type
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600'
                )}
              >
                <input
                  type="radio"
                  name="assignedTo"
                  value={type}
                  checked={assignedTo === type}
                  className="sr-only"
                />
                <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center', assignedTo === type ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600' : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500')}>
                  {type === 'all' ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                  )}
                </div>
                <div>
                  <div className="font-medium text-neutral-900 dark:text-white capitalize">{type === 'all' ? 'All Students' : 'Specific Students'}</div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {type === 'all' ? 'Every enrolled student' : 'Choose specific students'}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {assignedTo === 'selected' && (
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3">
              Select Students *
            </label>
            <div className="space-y-2 max-h-48 overflow-y-auto border border-neutral-200 dark:border-neutral-700 rounded-xl p-2">
              {studentUsers.map(student => (
                <label key={student.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800/50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedStudents.includes(student.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedStudents(prev => [...prev, student.id]);
                      } else {
                        setSelectedStudents(prev => prev.filter(id => id !== student.id));
                      }
                    }}
                    className="text-primary-600 focus:ring-primary-500 rounded"
                  />
                  <img src={student.avatar} alt={student.name} className="h-8 w-8 rounded-full object-cover" />
                  <div className="flex-1 text-left min-w-0">
                    <div className="font-medium text-sm text-neutral-900 dark:text-white truncate">{student.name}</div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400 truncate">{student.email}</div>
                  </div>
                </label>
              ))}
            </div>
            {errors.students && <p className="mt-1.5 text-sm text-danger-600 dark:text-danger-400">{errors.students}</p>}
          </div>
        )}

        <div className="flex justify-end gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-700">
          <Button type="button" variant="secondary" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            {initialData ? 'Save Changes' : 'Create Assignment'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}