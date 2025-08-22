import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { List, Award, Calendar, Star, UserCheck } from 'lucide-react';
import SuggestedMatches from '@/components/dashboard/suggested-matches';
import { BadgeCard } from '@/components/dashboard/badge-card';

function ProfileCompletionCard() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Profile Completion</CardTitle>
                <CardDescription>Complete your profile to get better matches.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-4">
                    <div className="text-3xl font-bold text-primary">75%</div>
                    <div className="flex-1">
                        <Progress value={75} className="h-2" />
                        <p className="text-xs text-muted-foreground mt-1">Next: Add profile picture</p>
                    </div>
                </div>
                <Button className="mt-4 w-full" variant="secondary">
                    <UserCheck className="mr-2 h-4 w-4" />
                    Complete Profile
                </Button>
            </CardContent>
        </Card>
    )
}


export default function DashboardPage() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Skills</CardTitle>
            <List className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              8 offered, 4 wanted
            </p>
            <div className="mt-2 flex flex-wrap gap-1">
              <Badge>Python</Badge>
              <Badge>Guitar</Badge>
              <Badge>SEO</Badge>
              <Badge variant="secondary">French</Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reputation</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.8 / 5.0</div>
            <p className="text-xs text-muted-foreground">
              Based on 25 completed swaps
            </p>
            <Progress value={96} className="mt-4 h-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Badges</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">
              New: "Skill Mentor"
            </p>
            <div className="mt-2">
                <Button size="sm" variant="outline">View All</Button>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              Next: French lesson tomorrow at 2 PM
            </p>
            <div className="mt-2">
                <Button size="sm" variant="outline">View Calendar</Button>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline">Suggested Matches</CardTitle>
            <CardDescription>
              AI-powered recommendations of users to swap with. Enter your details to find matches.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SuggestedMatches />
          </CardContent>
        </Card>
        <div className="space-y-4 md:space-y-8">
            <BadgeCard />
            <ProfileCompletionCard />
        </div>
      </div>
    </>
  );
}
