
const Dashboard = () => {
  const stats = [
    {
      title: 'Total Issues',
      value: '124',
      change: '+12%',
      changeType: 'positive',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/>
        </svg>
      ),
      iconBg: 'bg-blue-100 dark:bg-blue-900/20',
      iconColor: 'text-blue-500'
    },
    {
      title: 'Critical',
      value: '3',
      change: '+2',
      changeType: 'negative',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L1 21h22L12 2zm0 3.99L19.53 19H4.47L12 5.99zM11 16h2v2h-2zm0-6h2v4h-2z"/>
        </svg>
      ),
      iconBg: 'bg-red-50 dark:bg-red-900/20',
      iconColor: 'text-red-500'
    },
    {
      title: 'Resolved',
      value: '86',
      change: '+24%',
      changeType: 'positive',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      iconBg: 'bg-green-50 dark:bg-green-900/20',
      iconColor: 'text-green-600'
    },
    {
      title: 'Pending Review',
      value: '12',
      change: 'No change',
      changeType: 'neutral',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6 2v6h.01L6 8.01 10 12l-4 4 .01.01H6V22h12v-5.99h-.01L18 16l-4-4 4-3.99-.01-.01H18V2H6zm10 14.5V20H8v-3.5l4-4 4 4zm-4-5l-4-4V4h8v3.5l-4 4z"/>
        </svg>
      ),
      iconBg: 'bg-orange-50 dark:bg-orange-900/20',
      iconColor: 'text-orange-500'
    }
  ];

  const issues = [
    { id: '204', title: 'Login Bug on Safari', priority: 'High', priorityColor: 'red', status: 'Open', statusColor: 'blue' },
    { id: '203', title: 'Update Dashboard CSS', priority: 'Medium', priorityColor: 'yellow', status: 'In Progress', statusColor: 'purple' },
    { id: '202', title: 'Fix Typo in Footer', priority: 'Low', priorityColor: 'green', status: 'Resolved', statusColor: 'gray' },
    { id: '201', title: 'API Connection Timeout', priority: 'Critical', priorityColor: 'red', status: 'Pending', statusColor: 'orange' },
    { id: '200', title: 'New User Onboarding Flow', priority: 'Medium', priorityColor: 'yellow', status: 'Open', statusColor: 'blue' }
  ];

  const tasks = [
    { title: 'Review PR #402', time: 'Due Today', completed: false },
    { title: 'Update documentation', time: 'Completed', completed: true },
    { title: 'Meeting with design team', time: 'Tomorrow, 10:00 AM', completed: false },
    { title: 'Deploy hotfix to staging', time: 'Tomorrow, 2:00 PM', completed: false }
  ];

  return (
    <main className="flex-grow bg-gray-50 dark:bg-[#101922]">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Welcome back, Sarah</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#161e27] p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                <div className={`${stat.iconBg} ${stat.iconColor} p-2 rounded-lg`}>
                  {stat.icon}
                </div>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                <div className={`flex items-center gap-1 rounded px-2 py-1 text-xs font-medium ${
                  stat.changeType === 'positive' ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400' :
                  stat.changeType === 'negative' ? 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' :
                  'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                }`}>
                  {stat.changeType === 'positive' && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M7 14l5-5 5 5z"/>
                    </svg>
                  )}
                  <span>{stat.change}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Recent Issues Table */}
          <div className="lg:col-span-2 flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#161e27] p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Issues</h3>
              <button className="text-sm font-medium text-blue-500 hover:text-blue-700">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="py-3 pr-4 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">ID</th>
                    <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">Title</th>
                    <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">Priority</th>
                    <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">Status</th>
                    <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">Assignee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {issues.map((issue, index) => (
                    <tr key={index} className="group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="py-3 pr-4 text-sm font-medium text-gray-600 dark:text-gray-400">#{issue.id}</td>
                      <td className="py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">{issue.title}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                          issue.priorityColor === 'red' ? 'bg-red-50 text-red-700 ring-red-600/10 dark:bg-red-900/20 dark:text-red-400' :
                          issue.priorityColor === 'yellow' ? 'bg-yellow-50 text-yellow-800 ring-yellow-600/20 dark:bg-yellow-900/20 dark:text-yellow-500' :
                          'bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-900/20 dark:text-green-400'
                        }`}>
                          {issue.priority}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                          issue.statusColor === 'blue' ? 'bg-blue-50 text-blue-700 ring-blue-700/10 dark:bg-blue-900/20 dark:text-blue-400' :
                          issue.statusColor === 'purple' ? 'bg-purple-50 text-purple-700 ring-purple-700/10 dark:bg-purple-900/20 dark:text-purple-400' :
                          issue.statusColor === 'orange' ? 'bg-orange-50 text-orange-700 ring-orange-600/10 dark:bg-orange-900/20 dark:text-orange-400' :
                          'bg-gray-50 text-gray-600 ring-gray-500/10 dark:bg-gray-800 dark:text-gray-400'
                        }`}>
                          {issue.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500"></div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: My Tasks & Quick Note */}
          <div className="flex flex-col gap-6">
            {/* My Tasks Card */}
            <div className="flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#161e27] p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">My Tasks</h3>
                <button className="flex h-6 w-6 items-center justify-center rounded bg-gray-100 dark:bg-gray-800">
                  <svg className="w-4 h-4 text-gray-600 dark:text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                  </svg>
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {tasks.map((task, index) => (
                  <label key={index} className="flex items-start gap-3 py-2 group cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={task.completed}
                      className="h-5 w-5 cursor-pointer rounded border-2 border-gray-300 bg-transparent text-blue-500 focus:ring-0 checked:border-blue-500 checked:bg-blue-500 dark:border-gray-600"
                      readOnly
                    />
                    <div className="flex flex-col">
                      <p className={`text-sm font-medium leading-tight ${task.completed ? 'line-through text-gray-400' : 'text-gray-900 dark:text-white'} group-hover:text-blue-500 transition-colors`}>
                        {task.title}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{task.time}</p>
                    </div>
                  </label>
                ))}
              </div>
              <button className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent px-4 py-2 text-sm font-bold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
                <span>Add Task</span>
              </button>
            </div>

            {/* Quick Note Card */}
            <div className="flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gradient-to-br from-blue-50 to-transparent dark:from-blue-900/10 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Quick Note</h3>
              <textarea 
                className="h-24 w-full resize-none rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 text-sm text-gray-900 dark:text-white outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500" 
                placeholder="Draft a new issue idea..."
              ></textarea>
              <div className="flex justify-end">
                <button className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-bold text-white hover:bg-blue-600">
                  Save Draft
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;