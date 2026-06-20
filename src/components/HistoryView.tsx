'use client';

import React, { useState } from 'react';
import { useStore, Project } from '@/store/useStore';
import { Search, Download, Trash2, ChevronLeft, ChevronRight, Play } from 'lucide-react';

export default function HistoryView() {
  const { projects, deleteProject, setActiveProject, setTab, addToast } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1); // Reset to first page
  };

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination Math
  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProjects = filteredProjects.slice(startIndex, startIndex + itemsPerPage);

  const openProject = (p: Project) => {
    setActiveProject(p);
    setTab('projects');
  };

  const handleDownload = (p: Project, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!p.videoUrl) {
      addToast('No downloadable video file available.', 'error');
      return;
    }
    addToast(`Downloading ${p.name}...`, 'success');
  };

  const handleDelete = (id: string, name: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteProject(id);
    addToast(`Deleted project: ${name}`, 'warning');
  };

  return (
    <div className="grow p-6 space-y-6 overflow-y-auto flex flex-col justify-between h-full">
      <div className="space-y-4">
        {/* Title and stats bar */}
        <div>
          <h2 className="text-xl font-bold text-white">Project History</h2>
          <p className="text-xs text-zinc-500 mt-1">Review, download, or delete past AI rendering sessions.</p>
        </div>

        {/* Search Toolbar */}
        <div className="flex items-center gap-3 max-w-md w-full p-2.5 rounded-xl bg-dark-surface border border-white/5 shadow-inner">
          <Search className="w-4 h-4 text-zinc-500 shrink-0" />
          <input
            type="text"
            placeholder="Search projects by filename..."
            value={searchQuery}
            onChange={handleSearch}
            className="w-full bg-transparent text-xs text-white focus:outline-none placeholder-zinc-500"
          />
        </div>

        {/* Desktop Table */}
        <div className="glass-panel border border-white/5 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-charcoal text-xs font-mono text-zinc-500 uppercase">
                  <th className="p-4 font-semibold">Video Name</th>
                  <th className="p-4 font-semibold">Created Date</th>
                  <th className="p-4 font-semibold">Resolution</th>
                  <th className="p-4 font-semibold">Size</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {paginatedProjects.length > 0 ? (
                  paginatedProjects.map((p) => (
                    <tr
                      key={p.id}
                      onClick={() => openProject(p)}
                      className="text-xs text-zinc-300 hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <td className="p-4 font-semibold text-white flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-zinc-950 flex items-center justify-center text-zinc-500 shrink-0">
                          <Play className="w-3.5 h-3.5 fill-current" />
                        </div>
                        <span className="truncate max-w-[180px] sm:max-w-[280px]" title={p.name}>
                          {p.name}
                        </span>
                      </td>
                      <td className="p-4 font-mono text-zinc-400">{p.createdDate}</td>
                      <td className="p-4 font-mono">{p.resolution}</td>
                      <td className="p-4 font-mono">{p.fileSize}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${
                          p.status === 'Completed'
                            ? 'bg-lime-green/10 text-lime-green border-lime-green/20'
                            : p.status === 'Failed'
                              ? 'bg-red-500/10 text-red-500 border-red-500/20'
                              : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                        }`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={(e) => handleDownload(p, e)}
                            className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
                            title="Download video"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => handleDelete(p.id, p.name, e)}
                            className="p-2 rounded-lg hover:bg-red-500/10 text-zinc-500 hover:text-red-400 transition-colors"
                            title="Delete project"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-zinc-500">
                      No matching projects found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center justify-between border-t border-white/5 pt-4">
        <span className="text-xs text-zinc-500">
          Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredProjects.length)} of{' '}
          {filteredProjects.length} entries
        </span>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-lg border border-white/5 bg-dark-surface hover:bg-zinc-800 disabled:opacity-30 disabled:hover:bg-transparent text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="text-xs text-white font-mono px-3">
            Page {currentPage} of {totalPages}
          </div>
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg border border-white/5 bg-dark-surface hover:bg-zinc-800 disabled:opacity-30 disabled:hover:bg-transparent text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
