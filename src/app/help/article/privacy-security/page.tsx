'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeftIcon, ShieldCheckIcon, LockClosedIcon, EyeIcon, ServerIcon, DocumentTextIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function PrivacySecurityPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/help" className="inline-flex items-center text-emerald-600 hover:text-emerald-500 mb-4">
            <ArrowLeftIcon className="h-4 w-4 mr-2" />
            Back to Help Center
          </Link>
          <h1 className="text-4xl font-bold mb-4">Privacy & Security</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Your data privacy and security are fundamental to KAORI's design
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center mr-4">
                  <ShieldCheckIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Privacy-First Design</h2>
                  <p className="text-gray-600 dark:text-gray-400">Built with your privacy in mind</p>
                </div>
              </div>
              
              <p className="text-lg leading-relaxed mb-6">
                Yes, privacy and security are fundamental to KAORI's design. It is built as a 
                <strong> privacy-first companion</strong>, with options for on-device processing 
                to keep your sensitive user data on your device. KAORI ensures user-controlled 
                data retention and deletion, and adheres to privacy standards such as GDPR.
              </p>

              <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3 text-emerald-800 dark:text-emerald-200">
                  Our Privacy Promise
                </h3>
                <p className="text-emerald-700 dark:text-emerald-300">
                  Your data is managed with a focus on minimal sharing and is not sent to 
                  third-party cloud services unless explicitly required for synchronization 
                  or advanced features.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Security Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <LockClosedIcon className="h-8 w-8 text-emerald-600 mr-3" />
                  <h3 className="text-xl font-semibold">Data Encryption</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  All your data is encrypted both in transit and at rest using industry-standard 
                  encryption protocols to ensure maximum security.
                </p>
                <ul className="text-sm space-y-1 text-gray-500 dark:text-gray-400">
                  <li>• End-to-end encryption for sensitive data</li>
                  <li>• TLS 1.3 for data transmission</li>
                  <li>• AES-256 encryption at rest</li>
                  <li>• Secure key management</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <EyeIcon className="h-8 w-8 text-emerald-600 mr-3" />
                  <h3 className="text-xl font-semibold">User-Controlled Data</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  You have complete control over your data. View, export, or delete your 
                  information at any time through your account settings.
                </p>
                <ul className="text-sm space-y-1 text-gray-500 dark:text-gray-400">
                  <li>• Complete data portability</li>
                  <li>• One-click data deletion</li>
                  <li>• Transparent data usage</li>
                  <li>• Granular privacy controls</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <ServerIcon className="h-8 w-8 text-emerald-600 mr-3" />
                  <h3 className="text-xl font-semibold">On-Device Processing</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  With our Ultimate Privacy tier, sensitive data processing happens entirely 
                  on your device, never leaving your control.
                </p>
                <ul className="text-sm space-y-1 text-gray-500 dark:text-gray-400">
                  <li>• Local AI processing</li>
                  <li>• No cloud data sharing</li>
                  <li>• Complete data sovereignty</li>
                  <li>• Enhanced privacy protection</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <DocumentTextIcon className="h-8 w-8 text-emerald-600 mr-3" />
                  <h3 className="text-xl font-semibold">Compliance Standards</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  KAORI adheres to international privacy standards and regulations to ensure 
                  your rights are protected.
                </p>
                <ul className="text-sm space-y-1 text-gray-500 dark:text-gray-400">
                  <li>• GDPR compliance</li>
                  <li>• CCPA compliance</li>
                  <li>• SOC 2 Type II certified</li>
                  <li>• Regular security audits</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Data Handling */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">How We Handle Your Data</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3 text-emerald-600 dark:text-emerald-400">What We Collect</h4>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>• <strong>Account Information:</strong> Email, username, and profile details you provide</li>
                    <li>• <strong>Productivity Data:</strong> Tasks, goals, habits, and progress you track</li>
                    <li>• <strong>Mood Data:</strong> Mood entries and patterns you choose to share</li>
                    <li>• <strong>Usage Data:</strong> How you interact with KAORI to improve your experience</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 text-emerald-600 dark:text-emerald-400">How We Use It</h4>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>• <strong>Personalization:</strong> To provide tailored productivity insights and recommendations</li>
                    <li>• <strong>AI Coaching:</strong> To enable natural conversations and behavioral analysis</li>
                    <li>• <strong>Service Improvement:</strong> To enhance KAORI's features and user experience</li>
                    <li>• <strong>Support:</strong> To provide customer service and technical assistance</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 text-emerald-600 dark:text-emerald-400">What We Don't Do</h4>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>• <strong>No Selling:</strong> We never sell your personal data to third parties</li>
                    <li>• <strong>No Advertising:</strong> We don't use your data for targeted advertising</li>
                    <li>• <strong>No Sharing:</strong> We don't share your data unless required by law</li>
                    <li>• <strong>No Tracking:</strong> We don't track you across other websites or apps</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Privacy Controls */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Your Privacy Controls</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Data Management</h4>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>• Export all your data anytime</li>
                    <li>• Delete specific data categories</li>
                    <li>• Complete account deletion</li>
                    <li>• Data retention preferences</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Privacy Settings</h4>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>• Control data sharing preferences</li>
                    <li>• Manage AI conversation memory</li>
                    <li>• Choose processing location</li>
                    <li>• Opt-out of analytics</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Security Measures */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Security Measures</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3">Infrastructure Security</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    Our infrastructure is built with security-first principles, using industry-leading 
                    cloud providers and implementing multiple layers of protection.
                  </p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <li>• Multi-factor authentication</li>
                    <li>• Regular security audits</li>
                    <li>• Intrusion detection systems</li>
                    <li>• Automated threat monitoring</li>
                    <li>• Secure development practices</li>
                    <li>• Incident response procedures</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Your Account Security</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    We provide multiple security features to protect your account and give you 
                    control over your security settings.
                  </p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <li>• Two-factor authentication (2FA)</li>
                    <li>• Strong password requirements</li>
                    <li>• Login activity monitoring</li>
                    <li>• Suspicious activity alerts</li>
                    <li>• Session management</li>
                    <li>• Account recovery options</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card className="mb-8">
            <CardContent className="p-8 text-center">
              <h3 className="text-xl font-semibold mb-4">Questions About Privacy?</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Our privacy team is here to answer any questions about how we protect your data.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-emerald-600 hover:bg-emerald-700" asChild>
                  <Link href="/help/contact">Contact Privacy Team</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/privacy">Read Full Privacy Policy</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
