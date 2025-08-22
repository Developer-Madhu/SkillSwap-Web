import { type SuggestSkillMatchesOutput } from "@/ai/flows/suggest-skill-matches"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ArrowRight, MessageSquare, Repeat } from "lucide-react"

type Match = SuggestSkillMatchesOutput[0];

interface MatchCardProps {
    match: Match;
}

export function MatchCard({ match }: MatchCardProps) {
    const userInitial = match.userId.charAt(0).toUpperCase();

    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-4">
                        <Avatar>
                            <AvatarImage src={`https://placehold.co/100x100.png`} />
                            <AvatarFallback>{userInitial}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-base font-semibold">{match.userId}</CardTitle>
                            <p className="text-sm text-muted-foreground">{match.location}</p>
                            <p className="text-xs text-muted-foreground">{match.availability}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-sm font-semibold text-primary">{match.compatibilityScore}%</p>
                        <p className="text-xs text-muted-foreground">Match</p>
                    </div>
                </div>
                 <Progress value={match.compatibilityScore} className="w-full mt-2 h-2" />
            </CardHeader>
            <CardContent className="space-y-3">
                 <div>
                    <h4 className="text-sm font-semibold mb-1">They Offer:</h4>
                    <div className="flex flex-wrap gap-1">
                        {match.skillsOffered.map(skill => <Badge key={skill} variant="default">{skill}</Badge>)}
                    </div>
                </div>
                 <div>
                    <h4 className="text-sm font-semibold mb-1">They Want:</h4>
                    <div className="flex flex-wrap gap-1">
                        {match.skillsWanted.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
                <Button variant="outline" size="sm"><MessageSquare className="mr-2 h-4 w-4" /> Message</Button>
                <Button size="sm"><Repeat className="mr-2 h-4 w-4" /> Request Swap</Button>
            </CardFooter>
        </Card>
    )
}
