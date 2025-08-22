'use server';

import {
  suggestSkillMatches,
  type SuggestSkillMatchesInput,
  type SuggestSkillMatchesOutput,
} from '@/ai/flows/suggest-skill-matches';

export async function getMatches(
  input: SuggestSkillMatchesInput
): Promise<SuggestSkillMatchesOutput> {
  // In a real application, you would add authentication and validation here.
  // For example, check if the user is logged in before allowing them to call the AI flow.

  try {
    const matches = await suggestSkillMatches(input);
    return matches;
  } catch (error) {
    console.error('Error in suggestSkillMatches flow:', error);
    // You can re-throw the error or return a custom error object
    throw new Error('An error occurred while fetching skill matches.');
  }
}
