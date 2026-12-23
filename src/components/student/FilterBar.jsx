import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { clsx } from 'clsx';
import { Users, UserPlus, UserCheck, UserX, ChevronLeft, MoreHorizontal } from 'lucide-react';
import Button from '../common/Button';
import Modal from '../common/Modal';
import Input from '../common/Input';
import { useToast } from '../../context/ToastContext';

export default function GroupsPage() {
  const { courseId } = useParams();
  const { currentUser, getCourse, getCourseGroups, getStudentGroup, createGroup, joinGroup } = useAuth();
  const { success, error } = useToast();
  const navigate = useNavigate();

  const course = getCourse(courseId);
  const groups = getCourseGroups(courseId);
  const myGroup = getStudentGroup(courseId, currentUser.id);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('create'); // 'create' | 'join'
  const [newGroupName, setNewGroupName] = useState('');
  const [joinGroupId, setJoinGroupId] = useState('');
  const [errors, setErrors] = useState({});

  const availableGroups = groups.filter(g => g.id !== myGroup?.id && g.memberIds.length < 6);

  const validateCreate = () => {
    const newErrors = {};
    if (!newGroupName.trim()) newErrors.name = 'Group name is required';
    else if (newGroupName.trim().length < 2) newErrors.name = 'Group name must be at least 2 characters';
    if (groups.some(g => g.name.toLowerCase() === newGroupName.trim().toLowerCase())) {
      newErrors.name = 'A group with this name already exists';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateJoin = () => {
    const newErrors = {};
    if (!joinGroupId) newErrors.group = 'Please select a group to join';
    else if (groups.find(g => g.id === joinGroupId)?.memberIds.includes(currentUser.id)) {
      newErrors.group = 'You are already a member of this group';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreate = () => {
    if (!validateCreate()) return;
    const newGroup = createGroup(courseId, newGroupName.trim(), currentUser.id);
    success(`Group "${newGroup.name}" created! You are the leader.`);
    setShowModal(false);
    setNewGroupName('');
  };

  const handleJoin = () => {
    if (!validateJoin()) return;
    const joinedGroup = joinGroup(joinGroupId, currentUser.id);
    if (joinedGroup) {
      success(`Joined group "${joinedGroup.name}"!`);
      setShowModal(false);
      setJoinGroupId('');
    } else {
      error('Failed to join group');
    }
  };

  const handleLeaveGroup = () => {
    if (!confirm('Are you sure you want to leave this group?')) return;
    // In a real app, you'd call an API to leave the group
    // For now, we'll just show a message
    success('You have left the group (mock action)');
  };

  if (!course) {
    return (
      <div className="bg-white dark:bg-neutral-900 rounded-2xl p-12 text-center border border-neutral-200 dark:border-neutral-700">
        <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Course not found</h2>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)} aria-label="Back">
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div>
            <Link to={`/student/courses/${courseId}`} className="text-sm text-primary-600 dark:text-primary-400 hover:underline mb-1 inline-block">
              ← Back to {course.code}
            </Link>
            <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Groups</h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">{course.name} • {course.semester}</p>
          </div>
        </div>
        {!myGroup && (
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => { setModalMode('join'); setShowModal(true); }}>
              <Users className="w-4 h-4" /> Join Group
            </Button>
            <Button variant="primary" onClick={() => { setModalMode('create'); setShowModal(true); }}>
              <UserPlus className="w-4 h-4" /> Create Group
            </Button>
          </div>
        )}
      </div>

      {/* My Group */}
      <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-200 dark:border-neutral-700 overflow-hidden">
        <div className="p-5 border-b border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/50">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-primary-600 dark:text-primary-400" /> My Group
          </h2>
        </div>
        <div className="p-5">
          {myGroup ? (
            <div>
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-2xl font-bold text-primary-600 dark:text-primary-400">
                    {myGroup.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white">{myGroup.name}</h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">{myGroup.memberIds.length}/6 members</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {myGroup.leaderId === currentUser.id && (
                    <span className="px-2.5 py-1 text-xs font-semibold bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full flex items-center gap-1">
                      <UserCheck className="w-3 h-3" /> You are the leader
                    </span>
                  )}
                  <Button variant="outline" size="sm" onClick={handleLeaveGroup}>
                    <UserX className="w-4 h-4" /> Leave
                  </Button>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-3">Members</h4>
                <div className="space-y-2">
                  {myGroup.memberIds.map((memberId, index) => {
                    const member = currentUser.id === memberId ? currentUser :
                      course.studentIds.includes(memberId) ?
                        ({ id: memberId, name: `Student ${memberId.slice(-1)}`, email: `${memberId}@student.edu`, avatar: `https://ui-avatars.com/api/?name=Student+${memberId.slice(-1)}&background=2563eb&color=fff&size=150` }) : null;
                    // Note: In real app, you'd fetch all users from context
                    const isCurrent = memberId === currentUser.id;
                    const isLeader = memberId === myGroup.leaderId;

                    return (
                      <div key={memberId} className="flex items-center gap-3 p-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
                        <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-medium">
                          {member?.name?.charAt(0) || 'S'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-neutral-900 dark:text-white truncate">
                            {isCurrent ? 'You' : (member?.name || `Student ${memberId.slice(-1)}`)}
                            {isLeader && <span className="ml-2 px-1.5 py-0.5 text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded">Leader</span>}
                            {isCurrent && <span className="ml-2 px-1.5 py-0.5 text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded">You</span>}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                <Users className="w-8 h-8 text-neutral-400" />
              </div>
              <h3 className="text-lg font-medium text-neutral-900 dark:text-white mb-1">You're not in a group</h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">Create a group or join an existing one to collaborate on assignments.</p>
              <div className="flex justify-center gap-3">
                <Button variant="outline" onClick={() => { setModalMode('join'); setShowModal(true); }}>
                  <Users className="w-4 h-4" /> Join Group
                </Button>
                <Button variant="primary" onClick={() => { setModalMode('create'); setShowModal(true); }}>
                  <UserPlus className="w-4 h-4" /> Create Group
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Other Groups */}
      {availableGroups.length > 0 && (
        <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-200 dark:border-neutral-700 overflow-hidden">
          <div className="p-5 border-b border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/50">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-neutral-600 dark:text-neutral-400" /> Available Groups ({availableGroups.length})
            </h2>
          </div>
          <div className="divide-y divide-neutral-200 dark:divide-neutral-700">
            {availableGroups.map(group => (
              <div key={group.id} className="p-5 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-xl font-medium text-purple-600 dark:text-purple-400">
                      {group.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900 dark:text-white">{group.name}</h3>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        {group.memberIds.length}/6 members • Leader: Student {group.leaderId.slice(-1)}
                      </p>
                    </div>
                  </div>
                  <Button variant="primary" size="sm" onClick={() => { setJoinGroupId(group.id); setModalMode('join'); setShowModal(true); }}>
                    Join
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {groups.length === 0 && !myGroup && (
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-12 text-center border border-neutral-200 dark:border-neutral-700">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
            <Users className="w-8 h-8 text-neutral-400" />
          </div>
          <h3 className="text-lg font-medium text-neutral-900 dark:text-white mb-1">No groups yet</h3>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">Be the first to create a group for this course!</p>
          <Button variant="primary" onClick={() => { setModalMode('create'); setShowModal(true); }}>
            <UserPlus className="w-4 h-4" /> Create Group
          </Button>
        </div>
      )}

      {/* Group Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => { setShowModal(false); setErrors({}); setNewGroupName(''); setJoinGroupId(''); }}
        title={modalMode === 'create' ? 'Create Group' : 'Join Group'}
        size="md"
      >
        <div className="space-y-6">
          {modalMode === 'create' ? (
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                Create a new group for this course. You will become the group leader.
                Maximum 6 members per group.
              </p>
              <Input
                label="Group Name *"
                placeholder="e.g., Code Masters"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
                error={errors.name}
              />

              {groups.length > 0 && (
                <div className="mt-6">
                  <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">Existing groups in this course:</p>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {groups.map(group => (
                      <div key={group.id} className="p-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 font-medium text-sm">
                              {group.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium text-neutral-900 dark:text-white text-sm">{group.name}</p>
                              <p className="text-xs text-neutral-500 dark:text-neutral-400">{group.memberIds.length}/6 members</p>
                            </div>
                          </div>
                          {group.leaderId === currentUser.id && (
                            <span className="px-2 py-0.5 text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full">You are leader</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                Select an existing group to join for this course.
              </p>

              {availableGroups.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                    <Users className="w-6 h-6 text-neutral-400" />
                  </div>
                  <h3 className="text-lg font-medium text-neutral-900 dark:text-white mb-1">No groups available</h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">There are no groups with open spots.</p>
                  <Button variant="primary" onClick={() => { setModalMode('create'); setErrors({}); }}>
                    Create Group Instead
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {availableGroups.map(group => (
                    <label
                      key={group.id}
                      className={clsx(
                        'relative flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all',
                        joinGroupId === group.id
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600'
                      )}
                    >
                      <input
                        type="radio"
                        name="joinGroup"
                        value={group.id}
                        checked={joinGroupId === group.id}
                        onChange={() => setJoinGroupId(group.id)}
                        className="sr-only"
                      />
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 font-medium">
                          {group.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-neutral-900 dark:text-white truncate">{group.name}</p>
                          <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            {group.memberIds.length}/6 members • Leader: Student {group.leaderId.slice(-1)}
                          </p>
                        </div>
                        {joinGroupId === group.id && (
                          <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              )}

              {errors.group && <p className="text-sm text-danger-600 dark:text-danger-400">{errors.group}</p>}
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-700">
            <Button variant="secondary" onClick={() => { setShowModal(false); setErrors({}); setNewGroupName(''); setJoinGroupId(''); }}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={modalMode === 'create' ? handleCreate : handleJoin}
              disabled={modalMode === 'join' && !joinGroupId}
            >
              {modalMode === 'create' ? 'Create Group' : 'Join Group'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}