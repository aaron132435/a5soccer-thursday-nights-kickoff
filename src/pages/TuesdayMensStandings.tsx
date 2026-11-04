import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ExternalLink, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const TuesdayMensStandings = () => {
  const scheduleUrl = "https://docs.google.com/document/d/1tHCF3MQefo87yojhsNTBVc0yxKHooW1PjKQ6mv0VlkU/edit?usp=sharing";

  const rawStandings = [
    { team: "Big Dawgs FC", points: 16, wins: 5, losses: 0, draws: 1, ps: 15, psa: 5, psd: 10, played: 6 },
    { team: "Real CF Lyons", points: 14, wins: 4, losses: 0, draws: 2, ps: 21, psa: 7, psd: 14, played: 6 },
    { team: "Piggy Pigs FC", points: 13, wins: 4, losses: 1, draws: 1, ps: 22, psa: 10, psd: 12, played: 6 },
    { team: "The Collective", points: 12, wins: 4, losses: 2, draws: 0, ps: 17, psa: 15, psd: 2, played: 6 },
    { team: "Venator CF", points: 10, wins: 3, losses: 2, draws: 1, ps: 10, psa: 9, psd: 1, played: 6 },
    { team: "The Paulers", points: 6, wins: 2, losses: 4, draws: 0, ps: 11, psa: 19, psd: -8, played: 6 },
    { team: "Blue Lock", points: 2, wins: 0, losses: 4, draws: 2, ps: 9, psa: 16, psd: -7, played: 6 },
    { team: "Phantom XI", points: 1, wins: 0, losses: 4, draws: 1, ps: 7, psa: 17, psd: -10, played: 5 },
    { team: "Lions United", points: 0, wins: 0, losses: 5, draws: 0, ps: 5, psa: 17, psd: -12, played: 5 },
  ];

  const standings = [...rawStandings]
    .sort((a, b) => b.points - a.points || b.psd - a.psd)
    .map((team, index) => ({ ...team, position: index + 1 }));

  const handleOpenSchedule = () => {
    window.open(scheduleUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-green-600 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center mb-6">
            <Link to="/">
              <Button variant="ghost" className="text-white hover:bg-white/20 mr-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Tuesday Men's Fall Session</h1>
            <p className="text-xl text-green-100">Current Standings & Schedule</p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-green-700">Current Standings</CardTitle>
                  <p className="text-gray-600">Updated after each game week</p>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-16">Pos</TableHead>
                        <TableHead>Team</TableHead>
                        <TableHead className="text-center font-semibold">Pts</TableHead>
                        <TableHead className="text-center">W</TableHead>
                        <TableHead className="text-center">D</TableHead>
                        <TableHead className="text-center">L</TableHead>
                        <TableHead className="text-center">PS</TableHead>
                        <TableHead className="text-center">PSA</TableHead>
                        <TableHead className="text-center">PSD</TableHead>
                        <TableHead className="text-center">GP</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {standings.map((team) => (
                        <TableRow key={team.position} className={team.position <= 4 ? "bg-green-50" : ""}>
                          <TableCell className="font-medium text-center">{team.position}</TableCell>
                          <TableCell className="font-semibold">{team.team}</TableCell>
                          <TableCell className="text-center font-bold">{team.points}</TableCell>
                          <TableCell className="text-center">{team.wins}</TableCell>
                          <TableCell className="text-center">{team.draws}</TableCell>
                          <TableCell className="text-center">{team.losses}</TableCell>
                          <TableCell className="text-center">{team.ps}</TableCell>
                          <TableCell className="text-center">{team.psa}</TableCell>
                          <TableCell className="text-center">{team.psd}</TableCell>
                          <TableCell className="text-center">{team.played}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-green-700">Schedule</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                    Open the shared Google Drive schedule document.
                  </p>
                  <Button onClick={handleOpenSchedule} className="w-full bg-green-600 hover:bg-green-700">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Open Schedule
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-green-700">Season Info</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="font-semibold text-gray-800">Format</p>
                    <p className="text-gray-600">Men's 11v11</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Started</p>
                    <p className="text-gray-600">September 15th</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Location</p>
                    <p className="text-gray-600">Gaithersburg/Germantown</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-green-700 text-sm">Legend</CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-1">
                  <p><strong>GP</strong> - Games Played</p>
                  <p><strong>W</strong> - Wins</p>
                  <p><strong>D</strong> - Draws</p>
                  <p><strong>L</strong> - Losses</p>
                  <p><strong>PS</strong> - Points Scored</p>
                  <p><strong>PSA</strong> - Points Scored Against</p>
                  <p><strong>PSD</strong> - Point Differential</p>
                  <p><strong>Pts</strong> - Points (3 for win, 1 for draw)</p>
                  <div className="mt-3 p-2 bg-green-50 rounded">
                    <p className="text-green-700"><strong>Top 4 teams</strong> highlighted in green</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TuesdayMensStandings;
