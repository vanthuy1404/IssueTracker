
const Issues = () => {
  const issues = [
    {
      id: 'ISS-249',
      title: 'Login API returns 500 error on timeout',
      category: 'Backend',
      status: 'Open',
      statusColor: 'orange',
      createdBy: 'Sarah Miller',
      date: 'Oct 24, 2023'
    },
    {
      id: 'ISS-248',
      title: 'Update logo on landing page header',
      category: 'Design System',
      status: 'In Progress',
      statusColor: 'blue',
      createdBy: 'James Smith',
      date: 'Oct 23, 2023'
    },
    {
      id: 'ISS-247',
      title: 'Fix typos in Terms of Service',
      category: 'Legal',
      status: 'Done',
      statusColor: 'green',
      createdBy: 'Michael Chen',
      date: 'Oct 21, 2023'
    },
    {
      id: 'ISS-246',
      title: 'Refactor user authentication module',
      category: 'Security',
      status: 'In Progress',
      statusColor: 'blue',
      createdBy: 'Emily Davis',
      date: 'Oct 20, 2023'
    },
    {
      id: 'ISS-245',
      title: 'Mobile view breaking on iPhone 14',
      category: 'Frontend',
      status: 'Open',
      statusColor: 'orange',
      createdBy: 'Alex Johnson',
      date: 'Oct 19, 2023'
    }
  ];

  const getStatusStyles = (color: string) => {
    const styles = {
      orange: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 border-orange-200 dark:border-orange-800',
      blue: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800',
      green: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800'
    };
    return styles[color as keyof typeof styles];
  };

  return (
    <main className="flex-grow bg-gray-50 dark:bg-[#101922]">
      <div className="px-4 md:px-10 lg:px-40 py-8">
        <div className="w-full max-w-[1200px] mx-auto flex flex-col gap-6">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 px-4">
            <a className="text-gray-600 dark:text-gray-400 text-sm font-medium hover:text-blue-500 transition-colors" href="/dashboard">
              Dashboard
            </a>
            <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">/</span>
            <span className="text-gray-900 dark:text-white text-sm font-medium">Issues</span>
          </nav>

          {/* Page Heading */}
          <div className="flex flex-wrap justify-between items-end gap-4 px-4">
            <div className="flex flex-col gap-2">
              <h1 className="text-gray-900 dark:text-white text-3xl md:text-4xl font-black tracking-tight">
                All Issues
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-base max-w-2xl">
                Manage and track your team's tasks, bugs, and feedback requests in one place.
              </p>
            </div>
          </div>

          {/* Toolbar: Search & Filters */}
          <div className="px-4">
            <div className="flex flex-col md:flex-row gap-4 justify-between md:items-center bg-white dark:bg-[#16202a] p-2 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
              {/* Search */}
              <div className="flex-1 min-w-[280px] max-w-lg">
                <div className="flex h-10 w-full items-center rounded-lg bg-gray-100 dark:bg-gray-800/50 group focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
                  <div className="text-gray-600 dark:text-gray-400 flex items-center justify-center pl-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input 
                    className="flex-1 bg-transparent border-none focus:outline-none text-gray-900 dark:text-white placeholder:text-gray-600 dark:placeholder:text-gray-500 px-3 text-sm"
                    placeholder="Search issues by title, ID, or description..."
                    type="text"
                  />
                </div>
              </div>

              {/* Filters */}
              <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                {/* Status Filter */}
                <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 pl-4 pr-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  <p className="text-gray-900 dark:text-gray-200 text-sm font-medium whitespace-nowrap">Status: All</p>
                  <svg className="w-5 h-5 text-gray-900 dark:text-gray-200" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7 10l5 5 5-5z"/>
                  </svg>
                </button>

                {/* Sort Filter */}
                <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 pl-4 pr-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                  </svg>
                  <p className="text-gray-900 dark:text-gray-200 text-sm font-medium whitespace-nowrap">Sort by: Date</p>
                </button>
              </div>
            </div>
          </div>

          {/* Issue List Table */}
          <div className="px-4">
            <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-[#16202a]">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
                    <tr>
                      <th className="px-6 py-4 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider w-12">
                        <input 
                          className="rounded border-gray-300 dark:border-gray-600 text-blue-500 focus:ring-blue-500 bg-transparent" 
                          type="checkbox"
                        />
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                        Issue
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider w-40">
                        Status
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                        Created By
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                    {issues.map((issue, index) => (
                      <tr key={index} className="group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                        <td className="px-6 py-4">
                          <input 
                            className="rounded border-gray-300 dark:border-gray-600 text-blue-500 focus:ring-blue-500 bg-transparent" 
                            type="checkbox"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <a 
                              className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-blue-500 transition-colors" 
                              href="#"
                            >
                              {issue.title}
                            </a>
                            <span className="text-xs text-gray-600 dark:text-gray-500 mt-0.5">
                              {issue.id} • {issue.category}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusStyles(issue.statusColor)}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              issue.statusColor === 'orange' ? 'bg-orange-500' :
                              issue.statusColor === 'blue' ? 'bg-blue-500' :
                              'bg-green-500'
                            }`}></span>
                            {issue.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500"></div>
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-200">
                              {issue.createdBy}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-600 dark:text-gray-400">{issue.date}</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#16202a] px-6 py-3">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Showing <span className="font-medium text-gray-900 dark:text-white">1</span> to{' '}
                  <span className="font-medium text-gray-900 dark:text-white">5</span> of{' '}
                  <span className="font-medium text-gray-900 dark:text-white">42</span> results
                </p>
                <div className="flex gap-2">
                  <button 
                    className="inline-flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-1.5 text-sm font-medium text-gray-900 dark:text-gray-200 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 transition-colors" 
                    disabled
                  >
                    Previous
                  </button>
                  <button className="inline-flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-1.5 text-sm font-medium text-gray-900 dark:text-gray-200 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Issues;