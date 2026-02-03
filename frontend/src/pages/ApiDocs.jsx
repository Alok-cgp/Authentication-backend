import React from 'react';
import { Book, Download, Lock, Globe, Terminal, ChevronRight, Copy } from 'lucide-react';
import { toast } from 'react-hot-toast';

const ApiDocs = () => {
  const baseUrl = 'http://localhost:5000';

  const endpoints = [
    {
      group: 'Authentication',
      items: [
        {
          method: 'POST',
          path: '/api/v1/auth/register',
          desc: 'Register a new user',
          auth: false,
          body: `{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}`
        },
        {
          method: 'POST',
          path: '/api/v1/auth/login',
          desc: 'Authenticate user & get token',
          auth: false,
          body: `{
  "email": "john@example.com",
  "password": "password123"
}`
        },
        {
          method: 'GET',
          path: '/api/v1/auth/users',
          desc: 'Get all users (Admin Only)',
          auth: true
        }
      ]
    },
    {
      group: 'Tasks',
      items: [
        {
          method: 'GET',
          path: '/api/v1/tasks',
          desc: 'Get all user tasks',
          auth: true
        },
        {
          method: 'POST',
          path: '/api/v1/tasks',
          desc: 'Create a new task',
          auth: true,
          body: `{
  "title": "Task Title",
  "description": "Task description",
  "status": "pending"
}`
        },
        {
          method: 'PUT',
          path: '/api/v1/tasks/:id',
          desc: 'Update a task',
          auth: true,
          body: `{
  "title": "Updated Title",
  "status": "completed"
}`
        },
        {
          method: 'DELETE',
          path: '/api/v1/tasks/:id',
          desc: 'Delete a task',
          auth: true
        }
      ]
    }
  ];

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const handleDownload = () => {
    fetch('/postman_collection.json')
      .then(response => response.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'auth_task_api.postman_collection.json';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
      })
      .catch(() => toast.error('Error downloading collection'));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">API Documentation</h1>
          <p className="text-gray-600">Complete reference for our Auth & Task API</p>
        </div>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
        >
          <Download size={20} />
          Download Postman Collection
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Globe size={18} className="text-indigo-600" />
                Base URL
              </h3>
              <div className="bg-gray-50 p-3 rounded-lg flex items-center justify-between group">
                <code className="text-sm text-indigo-600">{baseUrl}</code>
                <button onClick={() => copyToClipboard(baseUrl)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <Copy size={14} className="text-gray-400 hover:text-gray-600" />
                </button>
              </div>
            </div>

            <nav className="space-y-1">
              {endpoints.map((group) => (
                <div key={group.group} className="pt-4 first:pt-0">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 px-3">
                    {group.group}
                  </h4>
                  {group.items.map((item) => (
                    <a
                      key={`${item.method}-${item.path}`}
                      href={`#${item.path}`}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <span className={`w-12 text-[10px] font-bold text-center py-0.5 rounded ${
                        item.method === 'GET' ? 'bg-green-100 text-green-700' :
                        item.method === 'POST' ? 'bg-blue-100 text-blue-700' :
                        item.method === 'PUT' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {item.method}
                      </span>
                      <span className="truncate">{item.path}</span>
                    </a>
                  ))}
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-12">
          {endpoints.map((group) => (
            <section key={group.group}>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b">{group.group}</h2>
              <div className="space-y-8">
                {group.items.map((item) => (
                  <div key={`${item.method}-${item.path}`} id={item.path} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                            item.method === 'GET' ? 'bg-green-100 text-green-700' :
                            item.method === 'POST' ? 'bg-blue-100 text-blue-700' :
                            item.method === 'PUT' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {item.method}
                          </span>
                          <code className="text-sm font-bold text-gray-900">{item.path}</code>
                        </div>
                        {item.auth && (
                          <div className="flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                            <Lock size={10} />
                            Auth Required
                          </div>
                        )}
                      </div>
                      <p className="text-gray-600 mb-6">{item.desc}</p>

                      {item.body && (
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                            <Terminal size={16} className="text-gray-400" />
                            Request Body
                          </h4>
                          <div className="relative group">
                            <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl text-sm overflow-x-auto">
                              <code>{item.body}</code>
                            </pre>
                            <button
                              onClick={() => copyToClipboard(item.body)}
                              className="absolute top-3 right-3 p-2 bg-gray-800 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-700"
                            >
                              <Copy size={14} className="text-gray-400" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ApiDocs;
