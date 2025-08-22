import { Award, BookOpen, MessageCircle, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const badges = [
    {
        icon: <Award className="w-8 h-8 text-yellow-500" />,
        title: "Skill Mentor",
        description: "5 swaps completed",
        earned: true,
    },
    {
        icon: <BookOpen className="w-8 h-8 text-blue-500" />,
        title: "Avid Learner",
        description: "Learned 3 new skills",
        earned: true,
    },
    {
        icon: <MessageCircle className="w-8 h-8 text-green-500" />,
        title: "Conversation Starter",
        description: "First message sent",
        earned: true,
    },
    {
        icon: <Users className="w-8 h-8 text-gray-400" />,
        title: "Community Builder",
        description: "Participate in a group session",
        earned: false,
    },
];

export function BadgeCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">My Badges</CardTitle>
        <CardDescription>
          Celebrate your milestones on SkillMatch.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {badges.map((badge) => (
            <div key={badge.title} className={`flex flex-col items-center text-center p-2 rounded-lg ${badge.earned ? '' : 'opacity-40'}`}>
                <div className={`p-3 rounded-full mb-2 ${badge.earned ? 'bg-accent/50' : 'bg-muted'}`}>
                    {badge.icon}
                </div>
              <h4 className="text-sm font-semibold">{badge.title}</h4>
              <p className="text-xs text-muted-foreground">{badge.description}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
