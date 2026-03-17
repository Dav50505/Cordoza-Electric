'use client';

import React, { useState } from 'react';
import { Button } from './ui/button';
import { Send } from 'lucide-react';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
}

interface FormErrors {
  firstName?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData?.firstName?.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData?.projectType) {
      newErrors.projectType = 'Please select a project type';
    }

    if (!formData?.message?.trim()) {
      newErrors.message = 'Please tell us about your project';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e?.target ?? {};
    if (name) {
      setFormData((prev) => ({ ...prev, [name]: value }));
      // Clear error when user starts typing
      if (errors?.[name as keyof FormErrors]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e?.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response?.json?.() ?? {};

      if (response?.ok && data?.success) {
        setSubmitStatus('success');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          projectType: '',
          message: '',
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* First Name & Last Name */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="firstName" className="block text-sm font-semibold text-[#1A1A1A] mb-2">
            First Name <span className="text-[#E07B00]">*</span>
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData?.firstName ?? ''}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#E07B00] focus:border-transparent"
            aria-invalid={!!errors?.firstName}
            aria-describedby={errors?.firstName ? 'firstName-error' : undefined}
          />
          {errors?.firstName && (
            <p id="firstName-error" className="mt-1 text-sm text-red-600">
              {errors.firstName}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="lastName" className="block text-sm font-semibold text-[#1A1A1A] mb-2">
            Last Name
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData?.lastName ?? ''}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#E07B00] focus:border-transparent"
          />
        </div>
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-[#1A1A1A] mb-2">
            Email <span className="text-[#E07B00]">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData?.email ?? ''}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#E07B00] focus:border-transparent"
            aria-invalid={!!errors?.email}
            aria-describedby={errors?.email ? 'email-error' : undefined}
          />
          {errors?.email && (
            <p id="email-error" className="mt-1 text-sm text-red-600">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-[#1A1A1A] mb-2">
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData?.phone ?? ''}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#E07B00] focus:border-transparent"
          />
        </div>
      </div>

      {/* Project Type */}
      <div>
        <label htmlFor="projectType" className="block text-sm font-semibold text-[#1A1A1A] mb-2">
          Project Type <span className="text-[#E07B00]">*</span>
        </label>
        <select
          id="projectType"
          name="projectType"
          value={formData?.projectType ?? ''}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#E07B00] focus:border-transparent"
          aria-invalid={!!errors?.projectType}
          aria-describedby={errors?.projectType ? 'projectType-error' : undefined}
        >
          <option value="">Select project type...</option>
          <option value="Residential">Residential</option>
          <option value="Commercial">Commercial</option>
          <option value="Multifamily">Multifamily</option>
          <option value="Industrial">Industrial</option>
          <option value="Not sure">Not sure</option>
        </select>
        {errors?.projectType && (
          <p id="projectType-error" className="mt-1 text-sm text-red-600">
            {errors.projectType}
          </p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-[#1A1A1A] mb-2">
          Tell Us About Your Project <span className="text-[#E07B00]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formData?.message ?? ''}
          onChange={handleChange}
          placeholder="Tell us about your project — type of work, location, timeline..."
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#E07B00] focus:border-transparent"
          aria-invalid={!!errors?.message}
          aria-describedby={errors?.message ? 'message-error' : undefined}
        />
        {errors?.message && (
          <p id="message-error" className="mt-1 text-sm text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <div>
        <Button type="submit" variant="primary" disabled={isSubmitting} className="w-full md:w-auto">
          <Send className="h-5 w-5 mr-2" />
          {isSubmitting ? 'Sending...' : 'Send My Request'}
        </Button>
      </div>

      {/* Status Messages */}
      {submitStatus === 'success' && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-md">
          <p className="text-green-800 font-semibold">
            Thank you! Your request has been received. We’ll contact you within 24-48 hours.
          </p>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-800 font-semibold">
            Sorry, there was an error submitting your request. Please call us at (707) 400-3219 or email
            daniel@cordozaelectric.com.
          </p>
        </div>
      )}
    </form>
  );
}
