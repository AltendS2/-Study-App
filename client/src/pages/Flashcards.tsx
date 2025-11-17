import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Layout from '@/components/Layout';
import { Plus, Trash2, RotateCcw } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';

interface Flashcard {
  id: string;
  front: string;
  back: string;
  deck: string;
  nextReview: Date;
  interval: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface Deck {
  id: string;
  name: string;
  cards: Flashcard[];
}

export default function Flashcards() {
  const [decks, setDecks] = useState<Deck[]>([
    {
      id: '1',
      name: 'Biologia Básica',
      cards: [
        {
          id: 'c1',
          front: 'O que é uma célula?',
          back: 'A célula é a unidade básica da vida, capaz de realizar todas as funções vitais.',
          deck: '1',
          nextReview: new Date(),
          interval: 1,
          difficulty: 'medium',
        },
        {
          id: 'c2',
          front: 'Qual é a diferença entre procariota e eucariota?',
          back: 'Procariótas não têm núcleo definido, enquanto eucariótas têm núcleo e organelas.',
          deck: '1',
          nextReview: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
          interval: 2,
          difficulty: 'medium',
        },
      ],
    },
    {
      id: '2',
      name: 'Matemática',
      cards: [
        {
          id: 'c3',
          front: 'Qual é o Teorema de Pitágoras?',
          back: 'a² + b² = c², onde c é a hipotenusa de um triângulo retângulo.',
          deck: '2',
          nextReview: new Date(),
          interval: 1,
          difficulty: 'easy',
        },
      ],
    },
  ]);

  const [selectedDeck, setSelectedDeck] = useState<string | null>(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [newDeck, setNewDeck] = useState('');
  const [newCard, setNewCard] = useState({ front: '', back: '' });

  const deck = selectedDeck ? decks.find((d) => d.id === selectedDeck) : null;
  const currentCard = deck?.cards[currentCardIndex];

  const handleAddDeck = () => {
    if (newDeck.trim()) {
      setDecks([
        ...decks,
        {
          id: Date.now().toString(),
          name: newDeck,
          cards: [],
        },
      ]);
      setNewDeck('');
    }
  };

  const handleAddCard = () => {
    if (selectedDeck && newCard.front.trim() && newCard.back.trim()) {
      setDecks(
        decks.map((d) =>
          d.id === selectedDeck
            ? {
                ...d,
                cards: [
                  ...d.cards,
                  {
                    id: Date.now().toString(),
                    front: newCard.front,
                    back: newCard.back,
                    deck: selectedDeck,
                    nextReview: new Date(),
                    interval: 1,
                    difficulty: 'medium',
                  },
                ],
              }
            : d
        )
      );
      setNewCard({ front: '', back: '' });
    }
  };

  const handleCardResponse = (difficulty: 'easy' | 'medium' | 'hard') => {
    if (!deck || !currentCard) return;

    const intervals = {
      easy: currentCard.interval * 2,
      medium: currentCard.interval + 1,
      hard: 1,
    };

    const updatedDecks = decks.map((d) =>
      d.id === selectedDeck
        ? {
            ...d,
            cards: d.cards.map((c) =>
              c.id === currentCard.id
                ? {
                    ...c,
                    difficulty,
                    interval: intervals[difficulty],
                    nextReview: new Date(
                      Date.now() + intervals[difficulty] * 24 * 60 * 60 * 1000
                    ),
                  }
                : c
            ),
          }
        : d
    );

    setDecks(updatedDecks);

    if (currentCardIndex < deck.cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setIsFlipped(false);
    } else {
      setSelectedDeck(null);
      setCurrentCardIndex(0);
      setIsFlipped(false);
    }
  };

  const handleDeleteDeck = (id: string) => {
    setDecks(decks.filter((d) => d.id !== id));
    if (selectedDeck === id) {
      setSelectedDeck(null);
      setCurrentCardIndex(0);
    }
  };

  if (selectedDeck && deck) {
    return (
      <Layout>
        <div className="container py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedDeck(null);
                  setCurrentCardIndex(0);
                  setIsFlipped(false);
                }}
                className="mb-4"
              >
                ← Voltar
              </Button>
              <h1 className="text-3xl font-bold text-foreground">{deck.name}</h1>
              <p className="text-muted-foreground">
                Cartão {currentCardIndex + 1} de {deck.cards.length}
              </p>
            </div>
          </div>

          {deck.cards.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Nenhum cartão neste baralho
                </p>
              </CardContent>
            </Card>
          ) : currentCard ? (
            <div className="space-y-8">
              {/* Flashcard */}
              <div className="flex justify-center">
                <div
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="w-full max-w-2xl h-96 bg-white rounded-xl shadow-lg cursor-pointer flex items-center justify-center border-2 border-accent/20 hover:border-accent/50 transition-all"
                >
                  <div className="text-center px-8">
                    <p className="text-sm text-muted-foreground mb-4">
                      {isFlipped ? 'Resposta' : 'Pergunta'}
                    </p>
                    <p className="text-4xl font-bold text-foreground">
                      {isFlipped ? currentCard.back : currentCard.front}
                    </p>
                    <p className="text-xs text-muted-foreground mt-8">
                      Clique para virar
                    </p>
                  </div>
                </div>
              </div>

              {/* Response Buttons */}
              {isFlipped && (
                <div className="flex justify-center gap-4">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => handleCardResponse('hard')}
                    className="gap-2"
                  >
                    Errei
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => handleCardResponse('medium')}
                    className="gap-2"
                  >
                    Mais ou Menos
                  </Button>
                  <Button
                    size="lg"
                    onClick={() => handleCardResponse('easy')}
                    className="gap-2"
                  >
                    Acertei!
                  </Button>
                </div>
              )}

              {/* Progress */}
              <Card>
                <CardHeader>
                  <CardTitle>Próxima Revisão</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-muted-foreground">
                      Intervalo: {currentCard.interval} dia(s)
                    </p>
                    <p className="text-foreground font-medium">
                      {currentCard.nextReview.toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : null}
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Flashcards</h1>
            <p className="text-muted-foreground">
              Crie baralhos e revise com repetição espaçada
            </p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Novo Baralho
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Criar Novo Baralho</DialogTitle>
                <DialogDescription>
                  Dê um nome ao seu novo baralho de flashcards
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Ex: Vocabulário em Inglês"
                  value={newDeck}
                  onChange={(e) => setNewDeck(e.target.value)}
                />
                <Button onClick={handleAddDeck} className="w-full">
                  Criar Baralho
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Decks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {decks.map((d) => (
            <Card key={d.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>{d.name}</CardTitle>
                <CardDescription>{d.cards.length} cartões</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Button
                    className="flex-1"
                    onClick={() => {
                      setSelectedDeck(d.id);
                      setCurrentCardIndex(0);
                      setIsFlipped(false);
                    }}
                    disabled={d.cards.length === 0}
                  >
                    Estudar
                  </Button>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setSelectedDeck(d.id)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Adicionar Cartão</DialogTitle>
                        <DialogDescription>
                          Adicione uma pergunta e resposta ao baralho
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-foreground mb-2 block">
                            Pergunta
                          </label>
                          <Textarea
                            placeholder="Ex: Qual é a capital da França?"
                            value={newCard.front}
                            onChange={(e) =>
                              setNewCard({ ...newCard, front: e.target.value })
                            }
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-foreground mb-2 block">
                            Resposta
                          </label>
                          <Textarea
                            placeholder="Ex: Paris"
                            value={newCard.back}
                            onChange={(e) =>
                              setNewCard({ ...newCard, back: e.target.value })
                            }
                          />
                        </div>
                        <Button onClick={handleAddCard} className="w-full">
                          Adicionar Cartão
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleDeleteDeck(d.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}
