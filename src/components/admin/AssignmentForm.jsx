import { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Input from '../common/Input';
import { clsx } from 'clsx';

export default function AssignmentForm({ 
  isOpen, 
  onClose, 
  onSave, 
  initialData = null,
  students = []
}) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    driveLink: 'https://drive.google.com/drive/folders/',
    assignedTo: 'all',
    targetStudents: []
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title,
        description: initialData.description,
        dueDate: initialData.dueDate ? new Date(initialData.dueDate).toISOString().slice(0, 16) : '',
        driveLink: initialData.driveLink,
        assignedTo: initialData.assignedTo,
        targetStudents: initialData.targetStudents || []
      });
    } else {
      setFormData({
        title: '',
        description: '',
        dueDate: '',
        driveLink: 'https://drive.google.com/drive/folders/',
        assignedTo: 'all',
        targetStudents: []
      });
    }
    setErrors({});
  }, [isOpen, initialData]);

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.dueDate) newErrors.dueDate = 'Due date is required';
    if (!formData.driveLink.trim()) newErrors.driveLink = 'Drive link is required';
    if (formData.assignedTo === 'selected' && formData.targetStudents.length === 0) {
      newErrors.targetStudents = 'Select at least one student';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSave({ ...formData, dueDate: new Date(formData.dueDate).toISOString() });
    }
  };

  const toggleStudent = (studentId) => {
    setFormData(prev => ({
      ...prev,
      targetStudents: prev.targetStudents.includes(studentId)
        ? prev.targetStudents.filter(id => id !== studentId)
        : [...prev.targetStudents, studentId]
    }));
  };

  const studentList = students.filter(u => u.role === 'student');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Edit Assignment' : 'Create New Assignment'} size="lg">
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Assignment Title"
          placeholder="e.g. Advanced Database Optimization"
          value={formData.title}
          onChange={e => setFormData({ ...formData, title: e.target.value })}
          error={errors.title}
        />

        <div>
          <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
            Description &amp; Instructions
          </label>
          <textarea
            rows="3"
            placeholder="Provide clear instructions for students..."
            value={formData.description}
            onChange={e => setFormData({ ...formData, description: e.target.value })}
            className={clsx(
              'w-full px-3.5 py-2.5 text-sm rounded-xl border transition-all duration-200',
              'resize-none',
              'bg-white text-neutral-900 placeholder:text-neutral-400 border-neutral-200',
              'dark:bg-neutral-900 dark:text-white dark:placeholder:text-neutral-500 dark:border-neutral-700',
              'focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500',
              'hover:border-neutral-300 dark:hover:border-neutral-600',
              'disabled:bg-neutral-100 dark:disabled:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50'
            )}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Due Date &amp; Time"
            type="datetime-local"
            value={formData.dueDate}
            onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
            error={errors.dueDate}
          />
          <Input
            label="Google Drive Folder Link"
            type="url"
            placeholder="https://drive.google.com/..."
            value={formData.driveLink}
            onChange={e => setFormData({ ...formData, driveLink: e.target.value })}
            error={errors.driveLink}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Assign To Students
          </label>
          <div className="space-y-3">
            <label className={clsx(
              'flex items-center gap-3 p-3 rounded-xl border-2 transition-all cursor-pointer',
              'border-neutral-200 dark:border-neutral-700',
              'hover:border-primary-300 dark:hover:border-primary-700',
              'bg-neutral-50/50 dark:bg-neutral-800/50',
              'has-[:checked]:border-primary-500 has-[:checked]:bg-primary-50 dark:has-[:checked]:bg-primary-900/20'
            )}>
              <input
                type="radio"
                name="assignedTo"
                checked={formData.assignedTo === 'all'}
                onChange={() => setFormData({ ...formData, assignedTo: 'all', targetStudents: [] })}
                className="text-primary-600 focus:ring-primary-500 h-4 w-4"
              />
              <span className="text-sm font-medium text-neutral-900 dark:text-white">All Students ({studentList.length})</span>
            </label>
            <label className={clsx(
              'flex items-center gap-3 p-3 rounded-xl border-2 transition-all cursor-pointer',
              'border-neutral-200 dark:border-neutral-700',
              'hover:border-primary-300 dark:hover:border-primary-700',
              'bg-neutral-50/50 dark:bg-neutral-800/50',
              'has-[:checked]:border-primary-500 has-[:checked]:bg-primary-50 dark:has-[:checked]:bg-primary-900/20'
            )}>
              <input
                type="radio"
                name="assignedTo"
                checked={formData.assignedTo === 'selected'}
                onChange={() => setFormData({ ...formData, assignedTo: 'selected' })}
                className="text-primary-600 focus:ring-primary-500 h-4 w-4"
              />
              <span className="text-sm font-medium text-neutral-900 dark:text-white">Selected Students</span>
            </label>
          </div>

          {formData.assignedTo === 'selected' && (
            <div className={clsx(
              'bg-neutral-50 dark:bg-neutral-900/50 p-3 rounded-xl border max-h-48 overflow-y-auto space-y-2',
              'border-neutral-200 dark:border-neutral-700',
              errors.targetStudents && 'border-danger-300 dark:border-danger-800'
            )}>
              {studentList.map(st => (
                <label key={st.id} className="flex items-center gap-3 text-sm cursor-pointer p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
                  <input
                    type="checkbox"
                    checked={formData.targetStudents.includes(st.id)}
                    onChange={() => toggleStudent(st.id)}
                    className="mt-0.5 h-4 w-4 rounded border-neutral-300 text-primary-600 focus:ring-primary-500 dark:border-neutral-600 dark:bg-neutral-800"
                  />
                  <img src={st.avatar} alt={st.name} className="h-6 w-6 rounded-full object-cover" />
                  <span className="text-neutral-900 dark:text-white">{st.name} ({st.email})</span>
                </label>
              ))}
              {errors.targetStudents && (
                <p className="text-xs text-danger-600 dark:text-danger-400 ml-9">{errors.targetStudents}</p>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center justify-end space-x-3 pt-4 border-t border-neutral-200 dark:border-neutral-700">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary">
            {initialData ? 'Save Changes' : 'Create Assignment'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}