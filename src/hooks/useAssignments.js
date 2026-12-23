import { useState, useEffect, useCallback } from 'react';
import { INITIAL_ASSIGNMENTS, INITIAL_SUBMISSIONS, ASSIGNMENT_STORAGE_KEY, SUBMISSION_STORAGE_KEY } from '../data/mockData';

export function useAssignments() {
  const [assignments, setAssignments] = useState(() => {
    const saved = localStorage.getItem(ASSIGNMENT_STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_ASSIGNMENTS;
  });

  const [submissions, setSubmissions] = useState(() => {
    const saved = localStorage.getItem(SUBMISSION_STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_SUBMISSIONS;
  });

  useEffect(() => {
    localStorage.setItem(ASSIGNMENT_STORAGE_KEY, JSON.stringify(assignments));
  }, [assignments]);

  useEffect(() => {
    localStorage.setItem(SUBMISSION_STORAGE_KEY, JSON.stringify(submissions));
  }, [submissions]);

  const createAssignment = useCallback((assignment) => {
    const newAsg = {
      ...assignment,
      id: `asg-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setAssignments(prev => [newAsg, ...prev]);
    return newAsg;
  }, []);

  const updateAssignment = useCallback((id, updates) => {
    setAssignments(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  }, []);

  const deleteAssignment = useCallback((id) => {
    setAssignments(prev => prev.filter(a => a.id !== id));
    setSubmissions(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const acknowledgeSubmission = useCallback((assignmentId, studentId, groupId = null, acknowledgedBy) => {
    setSubmissions(prev => {
      const assignmentSubs = prev[assignmentId] || {};
      const key = groupId || studentId;
      return {
        ...prev,
        [assignmentId]: {
          ...assignmentSubs,
          [key]: {
            status: 'acknowledged',
            acknowledgedAt: new Date().toISOString(),
            acknowledgedBy,
            groupId: groupId || null,
          }
        }
      };
    });
  }, []);

  const getSubmissionsForAssignment = useCallback((assignmentId) => {
    return submissions[assignmentId] || {};
  }, [submissions]);

  const getStudentSubmission = useCallback((assignmentId, studentId, groupId = null) => {
    const assignmentSubs = submissions[assignmentId] || {};
    if (groupId) {
      return assignmentSubs[groupId] || null;
    }
    return assignmentSubs[studentId] || null;
  }, [submissions]);

  return {
    assignments,
    submissions,
    createAssignment,
    updateAssignment,
    deleteAssignment,
    acknowledgeSubmission,
    getSubmissionsForAssignment,
    getStudentSubmission,
    setAssignments,
    setSubmissions,
  };
}