'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { getMatches } from '@/app/actions';
import { type SuggestSkillMatchesOutput } from '@/ai/flows/suggest-skill-matches';
import { Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { MatchCard } from './match-card';

const formSchema = z.object({
  userSkills: z.string().min(3, 'Please enter at least one skill you offer.'),
  desiredSkills: z
    .string()
    .min(3, 'Please enter at least one skill you want to learn.'),
  location: z.string().min(2, 'Please enter your location.'),
  availability: z.string().min(5, 'Please describe your availability.'),
});

export default function SuggestedMatches() {
  const [matches, setMatches] = useState<SuggestSkillMatchesOutput>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userSkills: '',
      desiredSkills: '',
      location: '',
      availability: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setMatches([]);
    try {
      const result = await getMatches({
        ...values,
        userSkills: values.userSkills.split(',').map((s) => s.trim()),
        desiredSkills: values.desiredSkills.split(',').map((s) => s.trim()),
        communityActivityScore: 75, // Mock value
      });
      setMatches(result);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch matches. Please try again.',
        variant: 'destructive',
      });
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="userSkills"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Skills I Offer</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Python, Guitar, SEO" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="desiredSkills"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Skills I Want to Learn</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., French, Baking, Public Speaking" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location / Timezone</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., London, UK or GMT" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="availability"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Availability</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Weekday evenings" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" disabled={isLoading}>
            <Wand2 className="mr-2 h-4 w-4" />
            {isLoading ? 'Finding Matches...' : 'Find Matches'}
          </Button>
        </form>
      </Form>
      
      <div className="space-y-4 pt-4">
        {isLoading && (
          <>
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </>
        )}
        {!isLoading && matches.length > 0 && (
          <div className="space-y-4">
             <h3 className="text-lg font-semibold font-headline">Top Matches</h3>
            {matches.map((match) => (
              <MatchCard key={match.userId} match={match} />
            ))}
          </div>
        )}
         {!isLoading && matches.length === 0 && !form.formState.isSubmitSuccessful && (
            <div className="text-center text-muted-foreground py-8">
                <p>Your AI-powered matches will appear here.</p>
            </div>
         )}
         {!isLoading && matches.length === 0 && form.formState.isSubmitSuccessful && (
            <div className="text-center text-muted-foreground py-8">
                <p>No matches found based on your criteria. Try broadening your search.</p>
            </div>
         )}
      </div>
    </div>
  );
}
