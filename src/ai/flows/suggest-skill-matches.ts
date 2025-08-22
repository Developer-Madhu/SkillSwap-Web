'use server';

/**
 * @fileOverview A skill matching AI agent.
 *
 * - suggestSkillMatches - A function that handles the skill matching process.
 * - SuggestSkillMatchesInput - The input type for the suggestSkillMatches function.
 * - SuggestSkillMatchesOutput - The return type for the suggestSkillMatches function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSkillMatchesInputSchema = z.object({
  userSkills: z
    .array(z.string())
    .describe('The skills that the user offers.'),
  desiredSkills: z
    .array(z.string())
    .describe('The skills that the user wants to learn.'),
  location: z.string().describe('The location of the user.'),
  availability: z.string().describe('The availability of the user.'),
  communityActivityScore: z
    .number()
    .describe(
      'A score representing the users contribution to the community, such as completed swaps and reviews.'
    ),
});
export type SuggestSkillMatchesInput = z.infer<typeof SuggestSkillMatchesInputSchema>;

const SuggestSkillMatchesOutputSchema = z.array(
  z.object({
    userId: z.string().describe('The ID of the matched user.'),
    skillsOffered: z
      .array(z.string())
      .describe('The skills offered by the matched user.'),
    skillsWanted: z
      .array(z.string())
      .describe('The skills wanted by the matched user.'),
    location: z.string().describe('The location of the matched user.'),
    availability: z.string().describe('The availability of the matched user.'),
    compatibilityScore: z
      .number()
      .describe(
        'A score representing how well the users match based on skills, location and availability.'
      ),
  })
);
export type SuggestSkillMatchesOutput = z.infer<typeof SuggestSkillMatchesOutputSchema>;

export async function suggestSkillMatches(input: SuggestSkillMatchesInput): Promise<SuggestSkillMatchesOutput> {
  return suggestSkillMatchesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSkillMatchesPrompt',
  input: {schema: SuggestSkillMatchesInputSchema},
  output: {schema: SuggestSkillMatchesOutputSchema},
  prompt: `You are a skill matching expert. Given a user's skills, desired skills, location, and availability, you will suggest potential skill matches.

User Skills: {{userSkills}}
Desired Skills: {{desiredSkills}}
Location: {{location}}
Availability: {{availability}}
Community Activity Score: {{communityActivityScore}}

Suggest potential matches based on the following criteria:

- Match users where A’s offered skill matches B’s wanted skill and vice versa.
- Prioritize by location/timezone & mutual availability.
- Consider community activity. Prefer matches with users with higher community activity.

Return a list of matches with the following information for each match:
- userId
- skillsOffered
- skillsWanted
- location
- availability
- compatibilityScore (A score representing how well the users match based on skills, location and availability.)
`,
});

const suggestSkillMatchesFlow = ai.defineFlow(
  {
    name: 'suggestSkillMatchesFlow',
    inputSchema: SuggestSkillMatchesInputSchema,
    outputSchema: SuggestSkillMatchesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
