'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowLeftIcon,
  EnvelopeIcon,
  ChatBubbleLeftRightIcon,
  PhoneIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { PublicHeader } from '@/components/layout/public-header';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: '',
    priority: 'medium',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const categories = [
    { value: 'general', label: 'General Question' },
    { value: 'technical', label: 'Technical Issue' },
    { value: 'billing', label: 'Billing & Plans' },
    { value: 'feature-request', label: 'Feature Request' },
    { value: 'bug-report', label: 'Bug Report' },
    { value: 'account', label: 'Account Issue' }
  ];

  const priorities = [
    { value: 'low', label: 'Low', description: 'General questions or feedback' },
    { value: 'medium', label: 'Medium', description: 'Feature requests or minor issues' },
    { value: 'high', label: 'High', description: 'Important issues affecting usage' },
    { value: 'urgent', label: 'Urgent', description: 'Critical issues blocking work' }
  ];

  const contactMethods = [
    {
      icon: EnvelopeIcon,
      title: 'Email Support',
      description: 'Get help via email within 24 hours',
      responseTime: 'Within 24 hours',
      availability: '24/7',
      action: 'Send us an email',
      color: 'emerald'
    },
    {
      icon: ChatBubbleLeftRightIcon,
      title: 'Live Chat',
      description: 'Chat with our support team in real-time',
      responseTime: 'Immediate',
      availability: 'Mon-Fri, 9AM-6PM EST',
      action: 'Start a chat',
      color: 'blue'
    },
    {
      icon: PhoneIcon,
      title: 'Phone Support',
      description: 'Speak directly with our support team',
      responseTime: 'Immediate',
      availability: 'Mon-Fri, 9AM-6PM EST',
      action: 'Call us',
      color: 'purple'
    }
  ];

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
      medium: 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300',
      high: 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-300',
      urgent: 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-300'
    };
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900">
        {/* Header */}
        <PublicHeader />

        <main className="pt-14">
          <div className="mx-auto max-w-2xl px-6 py-24 lg:px-8 text-center">
            <div className="mx-auto w-16 h-16 bg-emerald-100 dark:bg-emerald-900/20 rounded-full flex items-center justify-center mb-8">
              <CheckCircleIcon className="h-8 w-8 text-emerald-600" />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Message sent successfully!
            </h1>
            
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              Thank you for contacting us. We'll get back to you within 24 hours.
            </p>
            
            <div className="space-y-4">
              <Button className="!bg-emerald-600 hover:!bg-emerald-600" asChild>
                <Link href="/help">
                  Back to Help Center
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/help/contact">
                  Send another message
                </Link>
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <PublicHeader />

      <main>
        {/* Contact Header */}
        <div className="relative isolate overflow-hidden bg-white dark:bg-gray-900 pt-14">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="flex items-center mb-8">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/help">
                  <ArrowLeftIcon className="h-4 w-4 mr-2" />
                  Back to Help Center
                </Link>
              </Button>
            </div>
            
            <div className="mx-auto max-w-2xl lg:text-center">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
                Contact Support
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                Need help? We're here for you. Choose the best way to get in touch with our support team.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Methods */}
        <div className="bg-white dark:bg-gray-900 py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {contactMethods.map((method) => {
                const IconComponent = method.icon;
                return (
                  <Card key={method.title} className="hover:shadow-lg transition-shadow duration-300">
                    <CardHeader className="text-center">
                      <div className={`mx-auto w-12 h-12 bg-${method.color}-100 dark:bg-${method.color}-900/20 rounded-lg flex items-center justify-center mb-4`}>
                        <IconComponent className={`h-6 w-6 text-${method.color}-600`} />
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                        {method.title}
                      </CardTitle>
                      <p className="text-gray-600 dark:text-gray-400">
                        {method.description}
                      </p>
                    </CardHeader>
                    <CardContent className="text-center">
                      <div className="space-y-2 mb-6">
                        <div className="flex items-center justify-center text-sm text-gray-500 dark:text-gray-400">
                          <ClockIcon className="h-4 w-4 mr-2" />
                          {method.responseTime}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {method.availability}
                        </div>
                      </div>
                      <Button className={`w-full bg-${method.color}-600 hover:bg-${method.color}-700`}>
                        {method.action}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-gray-50 dark:bg-gray-800 py-16">
          <div className="mx-auto max-w-2xl px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Send us a message
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
            </div>

            <Card>
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="category" className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                        Category *
                      </label>
                      <select
                        id="category"
                        required
                        value={formData.category}
                        onChange={(e) => handleInputChange('category', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        <option value="">Select a category</option>
                        {categories.map((category) => (
                          <option key={category.value} value={category.value}>
                            {category.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="priority" className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                        Priority
                      </label>
                      <select
                        id="priority"
                        value={formData.priority}
                        onChange={(e) => handleInputChange('priority', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        {priorities.map((priority) => (
                          <option key={priority.value} value={priority.value}>
                            {priority.label} - {priority.description}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                      Subject *
                    </label>
                    <Input
                      id="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      placeholder="Brief description of your issue or question"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Please provide as much detail as possible about your issue or question..."
                    />
                  </div>

                  <div className="flex items-start space-x-3">
                    <InformationCircleIcon className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      We typically respond within 24 hours. For urgent issues, please call us directly or use live chat.
                    </p>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full !bg-emerald-600 hover:!bg-emerald-600"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white dark:bg-gray-900 py-16">
          <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Before you contact us
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              Check our FAQ section - you might find the answer you're looking for.
            </p>
            <Button variant="outline" size="lg" asChild>
              <Link href="/help">
                Browse FAQ
              </Link>
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-32" aria-labelledby="footer-heading">
        <h2 id="footer-heading" className="sr-only">Footer</h2>
        <div className="mx-auto max-w-7xl px-6 pb-8 lg:px-8">
          <div className="border-t border-gray-900/10 dark:border-gray-700/10 pt-8">
            <p className="text-xs leading-5 text-gray-500 dark:text-gray-400">&copy; 2025 Kriyzen. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
