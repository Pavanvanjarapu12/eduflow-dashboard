
import { useAuth } from '../../context/AuthContext';
import { useAssignments } from '../../hooks/useAssignments';
import { useMemo } from 'react';
import { format } from 'date-fns';
import { clsx } from 'clsx';
import { 
  Award, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  FileText, 
  TrendingUp,
  Calendar,
  User,
  Mail,
  Lock
} from 'lucide-react';
import Button from '../common/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../common/Card';

export default function StudentProfile() {
  const { currentUser } = useAuth();
  const { assignments, submissions } = useAssignments();

  // Filter assignments for this student
  const studentAssignments = useMemo(() => {
    return assignments.filter(asg => {
      if (asg.assignedTo === 'all') return true;
      if (asg.assignedTo === 'selected' && asg.targetStudents.includes(currentUser.id)) return true;
      return false;
    });
  }, [assignments, currentUser.id]);

  // Stats
  const totalAssigned = studentAssignments.length;
  const submittedCount = studentAssignments.filter(asg => {
    const sub = submissions[asg.id]?.[currentUser.id];
    return sub && sub.status === 'submitted';
  }).length;
  const pendingCount = studentAssignments.filter(asg => {
    const sub = submissions[asg.id]?.[currentUser.id];
    const isSubmitted = sub && sub.status === 'submitted';
    const isOverdue = new Date(asg.dueDate) < new Date() && !isSubmitted;
    return !isSubmitted && !isOverdue;
  }).length;
  const overdueCount = studentAssignments.filter(asg => {
    const sub = submissions[asg.id]?.[currentUser.id];
    const isSubmitted = sub && sub.status === 'submitted';
    return new Date(asg.dueDate) < new Date() && !isSubmitted;
  }).length;
  const completionRate = totalAssigned > 0 ? Math.round((submittedCount / totalAssigned) * 100) : 0;

  // Recent submissions
  const recentSubmissions = useMemo(() => {
    return studentAssignments
      .filter(asg => submissions[asg.id]?.[currentUser.id]?.status === 'submitted')
      .sort((a, b) => new Date(submissions[b.id][currentUser.id].submittedAt) - new Date(submissions[a.id][currentUser.id].submittedAt))
      .slice(0, 5);
  }, [studentAssignments, submissions, currentUser.id]);

  // Upcoming deadlines
  const upcomingDeadlines = useMemo(() => {
    const now = new Date();
    return studentAssignments
      .filter(asg => {
        const sub = submissions[asg.id]?.[currentUser.id];
        const isSubmitted = sub && sub.status === 'submitted';
        return !isSubmitted && new Date(asg.dueDate) > now;
      })
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
      .slice(0, 3);
  }, [studentAssignments, submissions, currentUser.id]);

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-700 overflow-hidden">
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img 
                  src={currentUser.avatar} 
                  alt={currentUser.name} 
                  className="h-24 w-24 rounded-2xl object-cover ring-4 ring-white/30"
                />
                <div className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center ring-2 ring-white">
                  <User className="w-3 h-3 text-primary-600" />
                </div>
              </div>
              <div className="min-w-0">
                <h1 className="text-2xl md:text-3xl font-bold text-white truncate">{currentUser.name}</h1>
                <p className="text-primary-100 mt-1">{currentUser.email}</p>
                <div className="flex items-center gap-3 mt-3">
                  <span className={clsx(
                    'px-3 py-1 rounded-full text-xs font-semibold capitalize',
                    currentUser.role === 'admin' 
                      ? 'bg-purple-100 text-purple-800' 
                      : 'bg-blue-100 text-blue-800'
                  )}>
                    {currentUser.role === 'admin' ? 'Professor' : 'Student'}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/20 text-white">
                    Member since {format(new Date(), 'MMMM yyyy')}
                  </span>
                </div>
              </div>
            </div>
            
            {/* Quick Stats */}
            <div className="hidden sm:flex items-center gap-6 text-white/90">
              <div className="text-center">
                <p className="text-2xl font-bold">{submittedCount}</p>
                <p className="text-xs uppercase tracking-wider">Submitted</p>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <p className="text-2xl font-bold">{pendingCount}</p>
                <p className="text-xs uppercase tracking-wider">Pending</p>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <p className="text-2xl font-bold">{completionRate}%</p>
                <p className="text-xs uppercase tracking-wider">Complete</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Stats */}
        <div className="sm:hidden px-6 py-4 bg-gradient-to-r from-primary-600 to-primary-700 border-b border-white/10">
          <div className="grid grid-cols-3 gap-4 text-white/90">
            <div className="text-center">
              <p className="text-xl font-bold">{submittedCount}</p>
              <p className="text-[10px] uppercase tracking-wider">Submitted</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold">{pendingCount}</p>
              <p className="text-[10px] uppercase tracking-wider">Pending</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold">{completionRate}%</p>
              <p className="text-[10px] uppercase tracking-wider">Complete</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard 
          title="Total Assigned" 
          value={totalAssigned} 
          icon={FileText} 
          color="primary" 
          subtitle={`${submittedCount} submitted, ${pendingCount} pending`}
        />
        <StatCard 
          title="Completed" 
          value={submittedCount} 
          icon={CheckCircle} 
          color="success" 
          subtitle={`${completionRate}% completion rate`}
        />
        <StatCard 
          title="Pending" 
          value={pendingCount} 
          icon={Clock} 
          color="warning" 
          subtitle={overdueCount > 0 ? `${overdueCount} overdue` : 'All on track'}
        />
        <StatCard 
          title="Progress" 
          value={`${completionRate}%`} 
          icon={TrendingUp} 
          color="primary" 
          subtitle="Overall completion"
        />
      </div>

      {/* Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Submissions */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5 text-primary-600" />
                Recent Submissions
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              {recentSubmissions.length === 0 ? (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-neutral-300 dark:text-neutral-600 mx-auto mb-3" />
                  <p className="text-neutral-500 dark:text-neutral-400">No submissions yet</p>
                  <p className="text-sm text-neutral-400 dark:text-neutral-500 mt-1">Submit your first assignment to see it here</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentSubmissions.map(asg => {
                    const sub = submissions[asg.id][currentUser.id];
                    return (
                      <div key={asg.id} className="flex items-center justify-between p-4 bg-neutral-50 dark:bg-neutral-900/50 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:border-primary-200 dark:hover:border-primary-800 transition-colors">
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
                            <CheckCircle className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-neutral-900 dark:text-white truncate">{asg.title}</p>
                            <p className="text-sm text-neutral-500 dark:text-neutral-400">
                              Submitted {format(new Date(sub.submittedAt), 'MMM d, yyyy \'at\' h:mm a')}
                            </p>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-success-100 text-success-700 dark:bg-success-900/40 dark:text-success-300">
                          Submitted
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar: Upcoming + Account Info */}
        <div className="space-y-6">
          {/* Upcoming Deadlines */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-warning-600" />
                Upcoming Deadlines
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              {upcomingDeadlines.length === 0 ? (
                <div className="text-center py-6">
                  <Calendar className="w-10 h-10 text-neutral-300 dark:text-neutral-600 mx-auto mb-2" />
                  <p className="text-neutral-500 dark:text-neutral-400 text-sm">All caught up!</p>
                  <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">No upcoming deadlines</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {upcomingDeadlines.map(asg => {
                    const isUrgent = new Date(asg.dueDate) < new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);
                    return (
                      <div key={asg.id} className={clsx(
                        'p-3 rounded-xl border transition-colors',
                        isUrgent 
                          ? 'bg-warning-50 dark:bg-warning-900/20 border-warning-200 dark:border-warning-800' 
                          : 'bg-neutral-50 dark:bg-neutral-900/50 border-neutral-200 dark:border-neutral-700'
                      )}>
                        <p className="font-medium text-sm text-neutral-900 dark:text-white truncate mb-1">{asg.title}</p>
                        <div className="flex items-center gap-2 text-xs">
                          <span className={clsx(
                            'px-2 py-0.5 rounded-full text-[10px] font-medium',
                            isUrgent 
                              ? 'bg-warning-100 text-warning-700 dark:bg-warning-900/40 dark:text-warning-300' 
                              : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
                          )}>
                            {format(new Date(asg.dueDate), 'MMM d, h:mm a')}
                          </span>
                          {isUrgent && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-warning-100 text-warning-700 dark:bg-warning-900/40 dark:text-warning-300">
                              Urgent
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Account Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-neutral-600" />
                Account Information
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-4">
              <div className="space-y-3">
                <InfoRow label="Name" value={currentUser.name} icon={User} />
                <InfoRow label="Email" value={currentUser.email} icon={Mail} />
                <InfoRow 
                  label="Role" 
                  value={currentUser.role === 'admin' ? 'Professor' : 'Student'} 
                  icon={User} 
                />
                <InfoRow 
                  label="Account ID" 
                  value={currentUser.id} 
                  icon={Lock} 
                  monospace
                />
              </div>
              
              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-700">
                <p className="text-xs text-neutral-500 dark:text-neutral-400 text-center mb-3">
                  Your data is stored locally in your browser's localStorage.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Helper Components
function StatCard({ title, value, icon: Icon, color, subtitle }) {
  const colors = {
    primary: 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 border-primary-200 dark:border-primary-800',
    success: 'bg-success-50 dark:bg-success-900/20 text-success-700 dark:text-success-300 border-success-200 dark:border-success-800',
    warning: 'bg-warning-50 dark:bg-warning-900/20 text-warning-700 dark:text-warning-300 border-warning-200 dark:border-warning-800',
  };

  return (
    <div className={clsx('p-4 rounded-xl border', colors[color])}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">{subtitle}</p>
        </div>
        <div className={clsx('w-12 h-12 rounded-xl flex items-center justify-center', colors[color].replace('bg-', 'bg-').replace('text-', 'bg-').replace('border-', ''))}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value, icon: Icon, monospace }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
        <Icon className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-neutral-500 dark:text-neutral-400">{label}</p>
        <p className={clsx('text-sm font-medium text-neutral-900 dark:text-white truncate', monospace && 'font-mono text-xs')}>
          {value}
        </p>
      </div>
    </div>
  );
}