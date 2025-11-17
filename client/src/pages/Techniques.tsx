import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Layout from '@/components/Layout';
import { Link } from 'wouter';
import {
  Clock,
  BookOpen,
  Lightbulb,
  Brain,
  Grid3x3,
  Zap,
  Target,
  Layers,
} from 'lucide-react';

const techniques = [
  {
    id: 'pomodoro',
    name: 'Pomodoro',
    description: 'Trabalhe em blocos de 25 minutos com pausas curtas',
    icon: Clock,
    color: 'bg-red-100 text-red-600',
    href: '/pomodoro',
  },
  {
    id: 'feynman',
    name: 'Técnica Feynman',
    description: 'Explique o conceito como se ensinasse alguém',
    icon: BookOpen,
    color: 'bg-blue-100 text-blue-600',
    href: '/techniques/feynman',
  },
  {
    id: 'flashcards',
    name: 'Flashcards',
    description: 'Cartões de memorização com repetição espaçada',
    icon: Zap,
    color: 'bg-yellow-100 text-yellow-600',
    href: '/flashcards',
  },
  {
    id: 'spaced-repetition',
    name: 'Repetição Espaçada',
    description: 'Revise em intervalos crescentes para fixar na memória',
    icon: Target,
    color: 'bg-green-100 text-green-600',
    href: '/techniques/spaced-repetition',
  },
  {
    id: 'active-recall',
    name: 'Active Recall',
    description: 'Teste-se frequentemente para recuperar informações',
    icon: Brain,
    color: 'bg-purple-100 text-purple-600',
    href: '/techniques/active-recall',
  },
  {
    id: 'mind-map',
    name: 'Mapa Mental',
    description: 'Organize ideias visualmente com conexões',
    icon: Grid3x3,
    color: 'bg-pink-100 text-pink-600',
    href: '/techniques/mind-map',
  },
  {
    id: 'sq3r',
    name: 'Técnica SQ3R',
    description: 'Survey, Question, Read, Recite, Review',
    icon: Layers,
    color: 'bg-indigo-100 text-indigo-600',
    href: '/techniques/sq3r',
  },
  {
    id: 'review-blocks',
    name: 'Blocos de Revisão',
    description: 'Revise automaticamente em horários ideais',
    icon: Lightbulb,
    color: 'bg-orange-100 text-orange-600',
    href: '/techniques/review-blocks',
  },
];

export default function Techniques() {
  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Técnicas de Estudo
          </h1>
          <p className="text-muted-foreground">
            Escolha o método que melhor se adequa ao seu estilo de aprendizado
          </p>
        </div>

        {/* Techniques Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techniques.map((technique) => {
            const Icon = technique.icon;
            return (
              <Link key={technique.id} href={technique.href}>
                <a>
                  <Card className="hover:shadow-lg transition-all cursor-pointer h-full hover:border-accent">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-4">
                        <div className={`p-3 rounded-lg ${technique.color}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                      </div>
                      <CardTitle>{technique.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="mb-4">
                        {technique.description}
                      </CardDescription>
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        Começar
                      </Button>
                    </CardContent>
                  </Card>
                </a>
              </Link>
            );
          })}
        </div>

        {/* Info Section */}
        <Card className="mt-8 bg-accent/5 border-accent/20">
          <CardHeader>
            <CardTitle className="text-accent">💡 Dica</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground">
              Combine diferentes técnicas para potencializar seu aprendizado. Por exemplo, use
              Pomodoro para estudar, Feynman para consolidar o conhecimento, e Flashcards com
              Repetição Espaçada para revisar.
            </p>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
