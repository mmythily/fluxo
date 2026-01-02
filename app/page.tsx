"use client";

import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    date: "",
    task: "",
    timebound: "",
    canBreakDown: "",
    location: "",
    idealEnvironment: false,
    feeling: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission here
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-8">Start session</h1>
          
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Task to complete */}
            <div>
              <label htmlFor="task" className="block text-sm font-medium text-gray-900 mb-2">
                Task to complete*
              </label>
              <textarea
                id="task"
                name="task"
                value={formData.task}
                onChange={handleInputChange}
                required
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-white"
                placeholder="Describe the task you want to complete..."
              />
            </div>

            {/* Time-bound */}
            <div>
              <label htmlFor="timebound" className="block text-sm font-medium text-gray-900 mb-2">
                Time-bound - can this be done in 30 min or less
              </label>
              <input
                type="text"
                id="timebound"
                name="timebound"
                value={formData.timebound}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-white"
                placeholder="15 min"
              />
            </div>

            {/* Can this task be broken down */}
            <div>
              <label htmlFor="canBreakDown" className="block text-sm font-medium text-gray-900 mb-2">
                Can this task be broken down into sub tasks
              </label>
              <textarea
                id="canBreakDown"
                name="canBreakDown"
                value={formData.canBreakDown}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-white"
                placeholder="List potential subtasks..."
              />
            </div>

            {/* Location */}
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-900 mb-2">
                Location*
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-white"
                placeholder="Where are you working?"
              />
            </div>

            {/* Access to ideal environment */}
            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="idealEnvironment"
                  checked={formData.idealEnvironment}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="text-sm font-medium text-gray-900">
                  Access to an ideal environment (boolean)
                </span>
              </label>
            </div>

            {/* How am I feeling */}
            <div>
              <label htmlFor="feeling" className="block text-sm font-medium text-gray-900 mb-2">
                How am I feeling?
              </label>
              <textarea
                id="feeling"
                name="feeling"
                value={formData.feeling}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-white"
                placeholder="Describe your current mood and energy level..."
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200"
              >
                Start Session
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
