import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Layout from '@/components/Layout';
import { Lightbulb, BookOpen, Zap, Clock, TrendingUp } from 'lucide-react';
import { Link } from 'wouter';

export default function Home() {
  const studyTime = 12.5; // hours this week
  const dailyStats = [
    { day: 'Seg', hours: 1.5 },
    { day: 'Ter', hours: 2.0 },
    { day: 'Qua', hours: 1.8 },
    { day: 'Qui', hours: 2.2 },
    { day: 'Sex', hours: 2.5 },
    { day: 'Sab', hours: 1.5 },
    { day: 'Dom', hours: 1.0 },
  ];

  const maxHours = Math.max(...dailyStats.map(d => d.hours));

  return (
    <Layout>
      <div className="container py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Bem-vindo de volta, Estudante! 👋
          </h1>
          <p className="text-muted-foreground">
            Você estudou {studyTime} horas esta semana. Continue assim!
          </p>
        </div>

        {/* Quick Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Link href="/techniques">
            <a>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Técnicas</CardTitle>
                    <Lightbulb className="w-5 h-5 text-accent" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Escolha seu método de estudo
                  </p>
                </CardContent>
              </Card>
            </a>
          </Link>

          <Link href="/notes">
            <a>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Anotações</CardTitle>
                    <BookOpen className="w-5 h-5 text-accent" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Organize suas ideias
                  </p>
                </CardContent>
              </Card>
            </a>
          </Link>

          <Link href="/flashcards">
            <a>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Flashcards</CardTitle>
                    <Zap className="w-5 h-5 text-accent" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Revise com repetição espaçada
                  </p>
                </CardContent>
              </Card>
            </a>
          </Link>

          <Link href="/progress">
            <a>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Progresso</CardTitle>
                    <TrendingUp className="w-5 h-5 text-accent" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Acompanhe seu desempenho
                  </p>
                </CardContent>
              </Card>
            </a>
          </Link>
        </div>

        {/* Weekly Study Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Horas de Estudo Esta Semana</CardTitle>
            <CardDescription>Seu progresso diário</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between h-48 gap-2">
              {dailyStats.map((stat) => (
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

        {/* Next Steps */}
        <Card>
          <CardHeader>
            <CardTitle>Próximos Passos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Revisão de Matemática</p>
                  <p className="text-sm text-muted-foreground">Próxima revisão em 2 horas</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Flashcards de Biologia</p>
                  <p className="text-sm text-muted-foreground">12 cartões aguardando revisão</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Criar anotações</p>
                  <p className="text-sm text-muted-foreground">Organize suas aulas de hoje</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
