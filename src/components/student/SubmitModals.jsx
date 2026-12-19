import { useState } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';

export default function SubmitModals({ assignment, onClose, onConfirm }) {
  const [step, setStep] = useState(1);

  if (!assignment) return null;

  const handleFirstConfirm = () => setStep(2);
  const handleFinalConfirm = () => {
    onConfirm(assignment.id);
    onClose();
    setStep(1);
  };

  return (
    <>
      <Modal isOpen={step === 1} onClose={onClose} title="Step 1: Confirm Submission" size="sm">
        <div className="space-y-4 text-center">
          <div className="text-4xl">📤</div>
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Have you completed your work?</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Have you uploaded all required files to the Drive folder for{" "}
            <span className="font-semibold">"{assignment.title}"</span>?
          </p>
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-neutral-200 dark:border-neutral-700">
            <Button variant="secondary" onClick={onClose}>Cancel</Button>
            <Button variant="primary" onClick={handleFirstConfirm}>
              Yes, I have submitted
            </Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={step === 2} onClose={() => setStep(1)} title="Step 2: Final Confirmation" size="sm">
        <div className="space-y-4 text-center">
          <div className="text-4xl">✨</div>
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Finalize your submission?</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Are you absolutely sure you want to finalize your submission for{" "}
            <span className="font-semibold">"{assignment.title}"</span>?
            This will lock your status to Submitted and notify your professor.
          </p>
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-neutral-200 dark:border-neutral-700">
            <Button variant="secondary" onClick={() => setStep(1)}>Go Back</Button>
            <Button variant="success" onClick={handleFinalConfirm}>
              Confirm &amp; Mark Submitted
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}