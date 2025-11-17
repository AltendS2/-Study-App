import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Layout from '@/components/Layout';
import { TrendingUp, Calendar, Target, Zap } from 'lucide-react';

export default function Progress() {
  const weeklyStats = [
    { day: 'Seg', hours: 1.5, cards: 15 },
    { day: 'Ter', hours: 2.0, cards: 20 },
    { day: 'Qua', hours: 1.8, cards: 18 },
    { day: 'Qui', hours: 2.2, cards: 22 },
    { day: 'Sex', hours: 2.5, cards: 25 },
    { day: 'Sab', hours: 1.5, cards: 15 },
    { day: 'Dom', hours: 1.0, cards: 10 },
  ];

  const monthlyStats = [
    { week: 'Semana 1', hours: 12.5 },
    { week: 'Semana 2', hours: 14.2 },
    { week: 'Semana 3', hours: 11.8 },
    { week: 'Semana 4', hours: 16.5 },
  ];

  const totalHours = weeklyStats.reduce((sum, stat) => sum + stat.hours, 0);
  const totalCards = weeklyStats.reduce((sum, stat) => sum + stat.cards, 0);
  const maxHours = Math.max(...weeklyStats.map((s) => s.hours));
  const maxCards = Math.max(...weeklyStats.map((s) => s.cards));

  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Progresso</h1>
          <p className="text-muted-foreground">
            Acompanhe seu desempenho e evolução no estudo
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Horas Esta Semana</CardTitle>
                <Calendar className="w-4 h-4 text-accent" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{totalHours.toFixed(1)}h</div>
              <p className="text-xs text-muted-foreground mt-1">+2.5h vs semana passada</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Cartões Revisados</CardTitle>
                <Zap className="w-4 h-4 text-accent" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{totalCards}</div>
              <p className="text-xs text-muted-foreground mt-1">Esta semana</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Sequência</CardTitle>
                <Target className="w-4 h-4 text-accent" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">5 dias</div>
              <p className="text-xs text-muted-foreground mt-1">Estudando consecutivamente</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Média Diária</CardTitle>
                <TrendingUp className="w-4 h-4 text-accent" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {(totalHours / 7).toFixed(1)}h
              </div>
              <p className="text-xs text-muted-foreground mt-1">Por dia</p>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Horas de Estudo Esta Semana</CardTitle>
            <CardDescription>Seu progresso diário</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between h-48 gap-2">
              {weeklyStats.map((stat) => (
                <div key={stat.day} className="flex flex-col items-center flex-1">
                  <div
                    className="w-full bg-accent rounded-t-lg transition-all hover:opacity-80"
                    style={{
                      height: `${(stat.hours / maxHours) * 100}%`,
                      minHeight: '20px',
                    }}
                    title={`${stat.hours}h`}
                  />
                  <p className="text-xs text-muted-foreground mt-2">{stat.day}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Flashcards Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Cartões Revisados Esta Semana</CardTitle>
            <CardDescription>Quantidade de flashcards estudados</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between h-48 gap-2">
              {weeklyStats.map((stat) => (
                <div key={stat.day} className="flex flex-col items-center flex-1">
                  <div
                    className="w-full bg-blue-500 rounded-t-lg transition-all hover:opacity-80"
                    style={{
                      height: `${(stat.cards / maxCards) * 100}%`,
                      minHeight: '20px',
                    }}
                    title={`${stat.cards} cartões`}
                  />
                  <p className="text-xs text-muted-foreground mt-2">{stat.day}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Tendência Mensal</CardTitle>
            <CardDescription>Horas de estudo por semana</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyStats.map((stat) => (
                <div key={stat.week}>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-foreground">{stat.week}</p>
                    <p className="text-sm font-bold text-accent">{stat.hours}h</p>
                  </div>
                  <div className="w-full bg-border rounded-full h-2">
                    <div
                      className="bg-accent rounded-full h-2 transition-all"
                      style={{ width: `${(stat.hours / 20) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
