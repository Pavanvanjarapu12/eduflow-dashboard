
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { format, isBefore, isValid } from 'date-fns';
import {
  ExternalLink,
  Search,
  BookOpen,
  ClipboardList,
  Users,
  Clock,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import clsx from 'clsx';

import { useAuth } from '../../context/AuthContext';
import { useAssignments } from '../../hooks/useAssignments';
import AssignmentForm from './AssignmentForm';
import Button from '../common/Button';

export default function ProfessorDashboard() {
  const {
    currentUser,
    allUsers,
    getUserCourses,
    getCourse
  } = useAuth();

  const {
    assignments,
    submissions,
    createAssignment,
    updateAssignment,
    deleteAssignment
  } = useAssignments();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState(null);

  const users = allUsers || [];
  const allAssignments = assignments || [];
  const submissionData = submissions || {};

  // Get professor courses
  const myCourses = useMemo(() => {
    if (!currentUser) return [];

    return getUserCourses(currentUser.id).filter(
      course => course.professorId === currentUser.id
    );
  }, [getUserCourses, currentUser]);

  // Get professor assignments
  const myAssignments = useMemo(() => {
    if (!currentUser) return [];

    return allAssignments.filter(
      assignment => assignment.createdBy === currentUser.id
    );
  }, [allAssignments, currentUser]);

  // Get eligible students
  const getEligibleStudents = (assignment) => {
    return users.filter(student => {
      if (student.role !== 'student') return false;

      if (assignment.assignedTo === 'all') return true;

      return assignment.targetStudents?.includes(student.id);
    });
  };

  // Check submission status
  const isStudentSubmitted = (assignment, student) => {
    const key =
      assignment.submissionType === 'group'
        ? `group-${student.id}`
        : student.id;

    return submissionData[key]?.status === 'acknowledged';
  };

  // Filter assignments
  const filteredAssignments = useMemo(() => {
    let result = [...myAssignments];

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();

      result = result.filter(assignment =>
        assignment.title?.toLowerCase().includes(query) ||
        assignment.description?.toLowerCase().includes(query)
      );
    }

    if (statusFilter !== 'all') {
      result = result.filter(assignment => {
        const dueDate = new Date(assignment.dueDate);
        const overdue = isValid(dueDate) && isBefore(dueDate, new Date());

        if (statusFilter === 'overdue') return overdue;
        if (statusFilter === 'active') return !overdue;

        return true;
      });
    }

    return result;
  }, [myAssignments, searchQuery, statusFilter]);

  // Assignment actions
  const handleOpenCreate = () => {
    setEditingAssignment(null);
    setShowForm(true);
  };

  const handleOpenEdit = (assignment) => {
    setEditingAssignment(assignment);
    setShowForm(true);
  };

  const handleDelete = (assignmentId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this assignment?'
    );

    if (confirmed) {
      deleteAssignment(assignmentId);
    }
  };

  const handleSave = (data) => {
    if (editingAssignment) {
      updateAssignment(editingAssignment.id, data);
    } else {
      createAssignment({
        ...data,
        createdBy: currentUser.id
      });
    }

    setShowForm(false);
    setEditingAssignment(null);
  };

  // Dashboard statistics
  const totalStudents = users.filter(
    user => user.role === 'student'
  ).length;

  const overdueCount = myAssignments.filter(assignment => {
    const date = new Date(assignment.dueDate);
    return isValid(date) && isBefore(date, new Date());
  }).length;

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 md:p-8 border border-neutral-200 dark:border-neutral-700 shadow-sm">

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">

          <div>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 mb-3">
              Professor Portal
            </span>

            <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white">
              Welcome, {currentUser?.name || 'Professor'}
            </h2>

            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2">
              Manage your courses, assignments and student submissions.
            </p>
          </div>

          <Button
            onClick={handleOpenCreate}
            variant="primary"
            size="lg"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Assignment
          </Button>

        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <StatCard
          title="My Courses"
          value={myCourses.length}
          icon={<BookOpen />}
          color="blue"
        />

        <StatCard
          title="Assignments"
          value={myAssignments.length}
          icon={<ClipboardList />}
          color="purple"
        />

        <StatCard
          title="Total Students"
          value={totalStudents}
          icon={<Users />}
          color="green"
        />

        <StatCard
          title="Overdue"
          value={overdueCount}
          icon={<Clock />}
          color="red"
        />

      </div>

      {/* Courses Overview */}
      <section className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-700 shadow-sm overflow-hidden">

        <div className="p-5 md:p-6 border-b border-neutral-200 dark:border-neutral-700">

          <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
            Your Courses
          </h3>

          <p className="text-sm text-neutral-500 mt-1">
            View and manage your teaching courses.
          </p>

        </div>

        {myCourses.length === 0 ? (

          <div className="p-10 text-center">
            <BookOpen className="w-10 h-10 mx-auto text-neutral-400 mb-3" />
            <p className="text-neutral-600 dark:text-neutral-300">
              No courses assigned yet.
            </p>
          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-5">

            {myCourses.map(course => {

              const courseAssignments = myAssignments.filter(
                assignment => assignment.courseId === course.id
              );

              const eligibleCount = courseAssignments.reduce(
                (sum, assignment) =>
                  sum + getEligibleStudents(assignment).length,
                0
              );

              const submittedCount = courseAssignments.reduce(
                (sum, assignment) =>
                  sum + getEligibleStudents(assignment).filter(
                    student => isStudentSubmitted(assignment, student)
                  ).length,
                0
              );

              const percentage = eligibleCount > 0
                ? Math.round((submittedCount / eligibleCount) * 100)
                : 0;

              return (

                <Link
                  key={course.id}
                  to={`/professor/courses/${course.id}`}
                  className="group p-5 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-neutral-800 dark:to-neutral-900 hover:border-blue-400 hover:shadow-md transition-all duration-200"
                >

                  <div className="flex justify-between items-center mb-4">

                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-white dark:bg-neutral-700 text-blue-700 dark:text-blue-300">
                      {course.code}
                    </span>

                    <BookOpen className="w-5 h-5 text-blue-500 group-hover:scale-110 transition-transform" />

                  </div>

                  <h4 className="text-lg font-bold text-neutral-900 dark:text-white">
                    {course.name}
                  </h4>

                  <p className="text-sm text-neutral-500 mt-1">
                    {course.semester}
                  </p>

                  <div className="mt-5">

                    <div className="flex justify-between text-xs mb-2">

                      <span className="text-neutral-500">
                        {courseAssignments.length} Assignments
                      </span>

                      <span className="font-semibold text-blue-600 dark:text-blue-400">
                        {percentage}% Complete
                      </span>

                    </div>

                    <div className="w-full h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">

                      <div
                        className="h-full bg-blue-600 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />

                    </div>

                  </div>

                </Link>

              );
            })}

          </div>

        )}

      </section>

      {/* Search and Filters */}
      <section className="bg-white dark:bg-neutral-900 p-4 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm">

        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">

          <div className="relative w-full md:max-w-md">

            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />

            <input
              type="text"
              placeholder="Search assignments..."
              value={searchQuery}
              onChange={event => setSearchQuery(event.target.value)}
              className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          <div className="flex items-center gap-3">

            <select
              value={statusFilter}
              onChange={event => setStatusFilter(event.target.value)}
              className="flex-1 md:flex-none px-4 py-3 text-sm rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="overdue">Overdue</option>
            </select>

            <span className="text-sm text-neutral-500 whitespace-nowrap">
              Total: <strong className="text-neutral-900 dark:text-white">
                {myAssignments.length}
              </strong>
            </span>

          </div>

        </div>

      </section>

      {/* Assignments List */}
      <section className="space-y-4">

        <div className="flex items-center justify-between">

          <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
            Assignment Management
          </h3>

          <span className="text-xs text-neutral-500">
            Showing {filteredAssignments.length} assignments
          </span>

        </div>

        {filteredAssignments.length === 0 ? (

          <div className="bg-white dark:bg-neutral-900 rounded-2xl p-12 text-center border border-neutral-200 dark:border-neutral-700">

            <ClipboardList className="w-12 h-12 mx-auto text-neutral-400 mb-4" />

            <h3 className="text-lg font-semibold text-neutral-800 dark:text-white">
              No assignments found
            </h3>

            <p className="text-sm text-neutral-500 mt-2">
              {searchQuery || statusFilter !== 'all'
                ? 'Try changing your search or filters.'
                : 'Create your first assignment to get started.'}
            </p>

          </div>

        ) : (

          filteredAssignments.map(assignment => {

            const course = getCourse(assignment.courseId);

            const eligibleStudents = getEligibleStudents(assignment);

            const submittedStudents = eligibleStudents.filter(
              student => isStudentSubmitted(assignment, student)
            );

            const totalEligible = eligibleStudents.length;
            const submittedCount = submittedStudents.length;

            const percentage = totalEligible > 0
              ? Math.round((submittedCount / totalEligible) * 100)
              : 0;

            const dueDate = new Date(assignment.dueDate);

            const overdue = isValid(dueDate) &&
              isBefore(dueDate, new Date());

            return (

              <div
                key={assignment.id}
                className="bg-white dark:bg-neutral-900 rounded-2xl p-5 md:p-6 border border-neutral-200 dark:border-neutral-700 shadow-sm hover:shadow-md transition-shadow space-y-5"
              >

                {/* Assignment Header */}
                <div className="flex flex-col md:flex-row md:justify-between gap-4">

                  <div className="flex-1 min-w-0">

                    <div className="flex flex-wrap items-center gap-2 mb-3">

                      <span className={clsx(
                        'px-3 py-1 rounded-full text-xs font-semibold',
                        assignment.submissionType === 'group'
                          ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300'
                          : 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                      )}>
                        {assignment.submissionType === 'group'
                          ? 'Group Assignment'
                          : 'Individual Assignment'}
                      </span>

                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                        {assignment.assignedTo === 'all'
                          ? 'All Students'
                          : `${assignment.targetStudents?.length || 0} Students`}
                      </span>

                      {overdue && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300">
                          Overdue
                        </span>
                      )}

                    </div>

                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white break-words">
                      {assignment.title}
                    </h3>

                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">
                      {assignment.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-neutral-500 dark:text-neutral-400">

                      {isValid(dueDate) && (
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {format(dueDate, 'PPpp')}
                        </span>
                      )}

                      {course && (
                        <span className="px-2 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800">
                          {course.code}
                        </span>
                      )}

                      {assignment.driveLink && (
                        <a
                          href={assignment.driveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          <ExternalLink className="w-3 h-3" />
                          OneDrive Link
                        </a>
                      )}

                    </div>

                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">

                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleOpenEdit(assignment)}
                    >
                      <Pencil className="w-4 h-4 mr-1" />
                      Edit
                    </Button>

                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(assignment.id)}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </Button>

                  </div>

                </div>

                {/* Submission Progress */}
                <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/70">

                  <div className="flex justify-between items-center mb-3">

                    <div>
                      <h4 className="text-sm font-semibold text-neutral-800 dark:text-white">
                        Submission Progress
                      </h4>

                      <p className="text-xs text-neutral-500 mt-1">
                        {submittedCount} out of {totalEligible} students submitted
                      </p>
                    </div>

                    <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {percentage}%
                    </span>

                  </div>

                  <div className="w-full h-2.5 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden">

                    <div
                      className="h-full rounded-full bg-blue-600 transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />

                  </div>

                </div>

                {/* Student Tracking */}
                <div>

                  <h4 className="text-sm font-semibold text-neutral-900 dark:text-white mb-3">
                    Student Submission Status
                  </h4>

                  {eligibleStudents.length === 0 ? (

                    <p className="text-sm text-neutral-500">
                      No students assigned to this assignment.
                    </p>

                  ) : (

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                      {eligibleStudents.map(student => {

                        const submitted = isStudentSubmitted(
                          assignment,
                          student
                        );

                        return (

                          <div
                            key={student.id}
                            className="flex items-center justify-between gap-3 p-3 rounded-xl border border-neutral-200 dark:border-neutral-700"
                          >

                            <div className="min-w-0">

                              <p className="text-sm font-medium text-neutral-900 dark:text-white truncate">
                                {student.name}
                              </p>

                              <p className="text-xs text-neutral-500 truncate">
                                {student.email}
                              </p>

                            </div>

                            {submitted ? (

                              <span className="flex items-center gap-1 text-xs font-semibold text-green-600 dark:text-green-400 shrink-0">
                                <CheckCircle2 className="w-4 h-4" />
                                Submitted
                              </span>

                            ) : (

                              <span className="flex items-center gap-1 text-xs font-semibold text-orange-600 dark:text-orange-400 shrink-0">
                                <AlertCircle className="w-4 h-4" />
                                Pending
                              </span>

                            )}

                          </div>

                        );
                      })}

                    </div>

                  )}

                </div>

              </div>

            );
          })

        )}

      </section>

      {/* Assignment Form */}
      <AssignmentForm
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingAssignment(null);
        }}
        onSave={handleSave}
        initialData={editingAssignment}
        students={users}
      />

    </div>
  );
}

// Statistics Card
function StatCard({ title, value, icon, color }) {

  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400',
    purple: 'bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400',
    green: 'bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400',
    red: 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400'
  };

  return (

    <div className="bg-white dark:bg-neutral-900 p-5 rounded-2xl border border-neutral-200 dark:border-neutral-700 shadow-sm">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            {title}
          </p>

          <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mt-2">
            {value}
          </h3>

        </div>

        <div className={clsx(
          'w-12 h-12 rounded-xl flex items-center justify-center',
          colorClasses[color]
        )}>
          {icon}
        </div>

      </div>

    </div>

  );
}
