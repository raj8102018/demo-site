'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  XIcon, 
  CalendarIcon, 
  FlagIcon, 
  TagIcon,
  CheckIcon,
  SquareIcon,
  ClockIcon
} from 'lucide-react';
import { TimeTracker } from './time-tracker';
import CategorySelector from '@/components/ui/category-selector';
import TagInput from '@/components/ui/tag-input';
import { TaskCategory, Task } from '@/lib/types/api';
import { tasksApi } from '@/lib/api/tasks';

interface TaskDetailModalProps {
  task: any;
  onClose: () => void;
}

export function TaskDetailModal({ task, onClose }: TaskDetailModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium' as 'high' | 'medium' | 'low',
    category: undefined as TaskCategory | undefined,
    tags: [] as string[],
    estimatedDuration: '',
    completed: false
  });

  const [isEditing, setIsEditing] = useState(!task);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || '',
        description: task.description || '',
        dueDate: task.due_date ? new Date(task.due_date).toISOString().split('T')[0] : '',
        priority: task.priority || 'medium',
        category: task.category,
        tags: task.tags || [],
        estimatedDuration: task.estimated_duration || '',
        completed: task.status === 'completed'
      });
    }
  }, [task]);

  const handleSave = async () => {
    setIsSaving(true);
    
    try {
      if (task) {
        // Update existing task
        await tasksApi.updateTask(task.id, {
          title: formData.title,
          description: formData.description || undefined,
          due_date: formData.dueDate && formData.dueDate.trim() ? formData.dueDate : undefined,
          priority: formData.priority as any,
          estimated_duration: formData.estimatedDuration || undefined,
          status: (formData.completed ? 'completed' : 'pending') as any,
          category: formData.category,
          tags: formData.tags
        });
      } else {
        // Create new task
        await tasksApi.createTask({
          title: formData.title,
          description: formData.description || undefined,
          due_date: formData.dueDate && formData.dueDate.trim() ? formData.dueDate : undefined,
          priority: formData.priority as any,
          estimated_duration: formData.estimatedDuration || undefined,
          status: (formData.completed ? 'completed' : 'pending') as any,
          category: formData.category,
          tags: formData.tags
        });
      }
      
      onClose();
      // Refresh the page to update the task list
      window.location.reload();
    } catch (error) {
      console.error('Error saving task:', error);
      alert('Failed to save task. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!task) return;
    
    if (confirm('Are you sure you want to delete this task?')) {
      try {
        await tasksApi.deleteTask(task.id);
        onClose();
        window.location.reload();
      } catch (error) {
        console.error('Error deleting task:', error);
        alert('Failed to delete task. Please try again.');
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 pb-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {task ? 'Task Details' : 'Create New Task'}
          </h2>
          <div className="flex items-center space-x-2">
            {task && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditing(!isEditing)}
                >
                  {isEditing ? 'View' : 'Edit'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDelete}
                  className="text-red-600 hover:text-red-700"
                >
                  Delete
                </Button>
              </>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
            >
              <XIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Title
            </label>
            {isEditing ? (
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter task title"
              />
            ) : (
              <p className="text-gray-900 dark:text-white font-medium">{formData.title}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Description
            </label>
            {isEditing ? (
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                rows={3}
                placeholder="Enter task description"
              />
            ) : (
              <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{formData.description || 'No description'}</p>
            )}
          </div>

          {/* Priority and Due Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Priority
              </label>
              {isEditing ? (
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value as 'high' | 'medium' | 'low' })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              ) : (
                <div className="flex items-center space-x-2">
                  <FlagIcon className={`h-4 w-4 ${
                    formData.priority === 'high' ? 'text-red-500' :
                    formData.priority === 'medium' ? 'text-yellow-500' : 'text-green-500'
                  }`} />
                  <span className="capitalize text-gray-700 dark:text-gray-300">{formData.priority}</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Due Date
              </label>
              {isEditing ? (
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                />
              ) : (
                <div className="flex items-center space-x-2">
                  <CalendarIcon className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">
                    {formData.dueDate ? new Date(formData.dueDate).toLocaleDateString() : 'No due date'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Category and Tags */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Category
              </label>
              {isEditing ? (
                <CategorySelector
                  value={formData.category}
                  onChange={(category) => setFormData({ ...formData, category })}
                />
              ) : (
                <span className="text-gray-700 dark:text-gray-300">
                  {formData.category || 'No category'}
                </span>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Tags
              </label>
              {isEditing ? (
                <TagInput
                  value={formData.tags || []}
                  onChange={(tags) => setFormData({ ...formData, tags })}
                />
              ) : (
                <div className="flex flex-wrap gap-1">
                  {formData.tags.length > 0 ? (
                    formData.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                      >
                        <TagIcon className="h-3 w-3 mr-1" />
                        {tag}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500 dark:text-gray-400">No tags</span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Estimated Duration */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Estimated Duration
            </label>
            {isEditing ? (
              <input
                type="text"
                value={formData.estimatedDuration}
                onChange={(e) => setFormData({ ...formData, estimatedDuration: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="e.g., 2 hours, 30 minutes"
              />
            ) : (
              <div className="flex items-center space-x-2">
                <ClockIcon className="h-4 w-4 text-gray-400" />
                <span className="text-gray-700 dark:text-gray-300">
                  {formData.estimatedDuration || 'No estimate'}
                </span>
              </div>
            )}
          </div>

          {/* Completion Status */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setFormData({ ...formData, completed: !formData.completed })}
              className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                formData.completed
                  ? 'bg-green-500 border-green-500 text-white'
                  : 'border-gray-300 dark:border-gray-600'
              }`}
            >
              {formData.completed && <CheckIcon className="h-3 w-3" />}
            </button>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {formData.completed ? 'Completed' : 'In Progress'}
            </span>
          </div>

          {/* Time Tracker - Only show for existing tasks */}
          {task && (
            <>
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Time Tracking</h3>
                <TimeTracker taskId={task.id} />
              </div>

            </>
          )}
        </div>

        {/* Footer - Always visible */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          {/* Left side - Delete button for existing tasks */}
          {task && (
            <Button
              variant="outline"
              onClick={async () => {
                if (confirm('Are you sure you want to delete this task?')) {
                  try {
                    await tasksApi.deleteTask(task.id);
                    console.log('Task deleted successfully');
                    onClose();
                  } catch (error) {
                    console.error('Error deleting task:', error);
                    alert('Failed to delete task. Please try again.');
                  }
                }
              }}
              className="text-red-600 border-red-200 hover:bg-red-50 dark:text-red-400 dark:border-red-800 dark:hover:bg-red-900/20"
            >
              Delete Task
            </Button>
          )}
          
          {/* Right side - Action buttons */}
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={isSaving || !formData.title.trim()}
              className={`${isSaving || !formData.title.trim() ? 'opacity-50 cursor-not-allowed' : ''} bg-blue-600 hover:bg-blue-700 text-white`}
            >
              {isSaving ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}