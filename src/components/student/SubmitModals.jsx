import { useState } from 'react';
import { clsx } from 'clsx';
import { format } from 'date-fns';
import { CheckCircle, AlertCircle, X, FileText } from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function SubmitModals({ assignment, onClose, onConfirm }) {
  const { currentUser, getStudentGroup } = useAuth();
  const { success, error } = useToast();
  const [step, setStep] = useState(1); // 1 = confirm, 2 = success
  const [isSubmitting, setIsSubmitting] = useState(false);

  const group = assignment?.submissionType === 'group' ? getStudentGroup(assignment.courseId, currentUser.id) : null;
  const isGroupLeader = group?.leaderId === currentUser.id;

  const handleConfirm = async () => {
    if (!assignment) return;
    setIsSubmitting(true);
    try {
      const groupId = assignment.submissionType === 'group' ? group?.id : null;
      await onConfirm(assignment.id, currentUser.id, groupId);
      setStep(2);
      success(assignment.submissionType === 'group'
        ? `Group submission acknowledged for ${group?.name}!`
        : 'Submission acknowledged successfully!');
    } catch (err) {
      error(err.message || 'Failed to acknowledge submission');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!assignment) return null;

  return (
    <Modal
      isOpen
      onClose={() => { if (step === 1) onClose(); }}
      title={step === 1 ? 'Confirm Acknowledgement' : 'Submission Acknowledged'}
      size="md"
    >
      {step === 1 && (
        <div className="space-y-6">
          <div className="p-4 bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                <FileText className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <p className="font-semibold text-neutral-900 dark:text-white">{assignment.title}</p>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  {assignment.submissionType === 'group' ? 'Group' : 'Individual'} assignment
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <p>You are about to acknowledge that you have submitted this assignment.</p>
            {assignment.submissionType === 'group' && (
              <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
                <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-medium">Group Submission</p>
                    <p>Only the group leader can acknowledge. This will mark the submission for all group members.</p>
                  </div>
                </div>
                {group && (
                  <p className="text-xs text-amber-600 dark:text-amber-500 mt-2">
                    Your group: <span className="font-medium">{group.name}</span> {isGroupLeader ? '(You are the leader)' : ''}
                  </p>
                )}
              </div>
            )}
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              A timestamp will be recorded. This action cannot be undone.
            </p>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-700">
            <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>Cancel</Button>
            <Button variant="primary" onClick={handleConfirm} loading={isSubmitting}>
              <FileText className="w-4 h-4" /> Confirm Acknowledgement
            </Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="text-center space-y-6 py-4">
          <div className="mx-auto w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Submission Acknowledged!</h3>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              {assignment.submissionType === 'group' && group
                ? `Acknowledged for group "${group.name}" on ${format(new Date(), 'PPpp')}`
                : `Acknowledged on ${format(new Date(), 'PPpp')}`}
            </p>
            {assignment.submissionType === 'group' && group && !isGroupLeader && (
              <p className="text-xs text-primary-600 dark:text-primary-400 mt-2">
                Acknowledged by group leader
              </p>
            )}
          </div>
          <Button variant="primary" onClick={onClose} className="w-full">
            Done
          </Button>
        </div>
      )}
    </Modal>
  );
}