import { useState, useEffect, useCallback } from 'react';
import { INITIAL_ASSIGNMENTS, INITIAL_SUBMISSIONS } from '../data/mockData';

export function useAssignments() {
  const [assignments, setAssignments] = useState(() => {
    const saved = localStorage.getItem('eduflow_assignments');
    return saved ? JSON.parse(saved) : INITIAL_ASSIGNMENTS;
  });

  const [submissions, setSubmissions] = useState(() => {
    const saved = localStorage.getItem('eduflow_submissions');
    return saved ? JSON.parse(saved) : INITIAL_SUBMISSIONS;
  });

  useEffect(() => {
    localStorage.setItem('eduflow_assignments', JSON.stringify(assignments));
  }, [assignments]);

  useEffect(() => {
    localStorage.setItem('eduflow_submissions', JSON.stringify(submissions));
  }, [submissions]);

  const createAssignment = useCallback((assignment) => {
    const newAsg = { ...assignment, id: `asg-${Date.now()}` };
    setAssignments(prev => [newAsg, ...prev]);
    return newAsg;
  }, []);

  const updateAssignment = useCallback((id, updates) => {
    setAssignments(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  }, []);

  const deleteAssignment = useCallback((id) => {
    setAssignments(prev => prev.filter(a => a.id !== id));
  }, []);

  const submitAssignment = useCallback((assignmentId, studentId) => {
    setSubmissions(prev => ({
      ...prev,
      [assignmentId]: {
        ...(prev[assignmentId] || {}),
        [studentId]: { status: 'submitted', submittedAt: new Date().toISOString() }
      }
    }));
  }, []);

  return {
    assignments,
    submissions,
    createAssignment,
    updateAssignment,
    deleteAssignment,
    submitAssignment,
    setAssignments,
    setSubmissions
  };
}