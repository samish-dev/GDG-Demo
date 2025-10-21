'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Mail, CheckCircle, Loader2, Gift } from 'lucide-react';
import { EmailCaptureProps } from '@/types/landing-page';

// Form validation schema
const emailCaptureSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  consent: z
    .boolean()
    .refine(val => val === true, 'You must agree to receive emails'),
});

type FormData = z.infer<typeof emailCaptureSchema>;

export function EmailCapture({
  headline,
  subheadline,
  placeholder,
  ctaText,
  requireGdprConsent,
  onSubmit
}: EmailCaptureProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(emailCaptureSchema),
    defaultValues: {
      email: '',
      consent: false,
    },
  });

  const handleSubmit = async (data: FormData) => {
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Analytics tracking
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'click', {
          event_category: 'Email Capture',
          event_label: 'Email Signup Attempt',
          event_location: 'email-capture-section'
        });
      }

      await onSubmit(data.email, data.consent);
      
      // Success analytics
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'conversion', {
          event_category: 'Email Capture',
          event_label: 'Email Signup Success',
        });
      }

      setIsSuccess(true);
      form.reset();
    } catch (error) {
      setSubmitError(
        error instanceof Error 
          ? error.message 
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto text-center">
            <CardContent className="pt-12 pb-12">
              <div className="mb-6">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  Welcome to the Community!
                </h3>
                <p className="text-muted-foreground">
                  Thank you for joining us! Check your email for exclusive offers and updates.
                </p>
              </div>
              
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-center gap-2 text-green-700">
                  <Gift className="w-5 h-5" />
                  <span className="font-medium">
                    Special offer sent to your inbox! 🎉
                  </span>
                </div>
              </div>
              
              <Button
                onClick={() => setIsSuccess(false)}
                variant="ghost"
                className="text-primary hover:text-primary-foreground hover:bg-primary"
              >
                Join another email? →
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10" id="newsletter">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content Column */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  {headline}
                </h2>
                {subheadline && (
                  <p className="text-lg text-muted-foreground">
                    {subheadline}
                  </p>
                )}
              </div>
              
              {/* Benefits List */}
              <ul className="space-y-3">
                {[
                  'Exclusive early access to new products',
                  'Special member-only discounts up to 30%',
                  'Weekly oral health tips from experts',
                  'No spam, unsubscribe anytime'
                ].map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
              
              {/* Social Proof */}
              <div className="flex items-center gap-4 pt-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full border-2 border-background flex items-center justify-center text-xs font-semibold text-primary"
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <div className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">15,000+</span> people 
                  have already joined our community
                </div>
              </div>
            </div>
            
            {/* Form Column */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-center flex items-center justify-center gap-2">
                  <Mail className="w-5 h-5 text-primary" />
                  Join Our Newsletter
                </CardTitle>
              </CardHeader>
              
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
                    {/* Email Field */}
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input
                              placeholder={placeholder}
                              type="email"
                              className="h-12"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    {/* GDPR Consent */}
                    {requireGdprConsent && (
                      <FormField
                        control={form.control}
                        name="consent"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel className="text-sm">
                                I agree to receive emails and marketing communications
                              </FormLabel>
                              <FormDescription className="text-xs">
                                You can unsubscribe at any time. See our{' '}
                                <a href="/privacy" className="text-primary hover:underline">
                                  Privacy Policy
                                </a>
                                .
                              </FormDescription>
                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />
                    )}
                    
                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-12 text-base font-semibold"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Subscribing...
                        </>
                      ) : (
                        ctaText
                      )}
                    </Button>
                    
                    {/* Error Message */}
                    {submitError && (
                      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                        {submitError}
                      </div>
                    )}
                  </form>
                </Form>
                
                {/* Security Notice */}
                <div className="mt-6 text-center text-xs text-muted-foreground">
                  <p>🔒 Your information is secure and will never be shared with third parties</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}