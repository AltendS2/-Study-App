import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { X, Maximize2, Minimize2 } from 'lucide-react';

type SessionType = 'work' | 'break';

export default function FocusMode() {
  const [sessionType, setSessionType] = useState<SessionType>('work');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [workDuration, setWorkDuration] = useState(25);
  const [breakDuration, setBreakDuration] = useState(5);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  const totalTime = sessionType === 'work' ? workDuration * 60 : breakDuration * 60;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      // Session completed
      playSound();

      if (sessionType === 'work') {
        setSessionsCompleted((prev) => prev + 1);
        setSessionType('break');
        setTimeLeft(breakDuration * 60);
      } else {
        setSessionType('work');
        setTimeLeft(workDuration * 60);
      }
      setIsRunning(false);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, sessionType, workDuration, breakDuration]);

  const playSound = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  const handleFullscreen = async () => {
    if (!isFullscreen) {
      try {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } catch (err) {
        console.error('Erro ao entrar em tela cheia:', err);
      }
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-background flex flex-col items-center justify-center">
      {/* Header */}
      <div className="absolute top-4 right-4 flex gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleFullscreen}
          className="text-foreground hover:bg-muted"
        >
          {isFullscreen ? (
            <Minimize2 className="w-5 h-5" />
          ) : (
            <Maximize2 className="w-5 h-5" />
          )}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => window.history.back()}
          className="text-foreground hover:bg-muted"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Main Timer */}
      <div className="flex flex-col items-center justify-center flex-1">
        {/* Session Type */}
        <div className="text-2xl text-muted-foreground mb-8">
          {sessionType === 'work' ? '🎯 Hora de Estudar' : '☕ Hora de Descansar'}
        </div>

        {/* Timer Display */}
        <div className="text-9xl font-bold text-accent mb-8 font-mono">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>

        {/* Controls */}
        <div className="flex gap-6 mb-12">
          <Button
            size="lg"
            onClick={() => setIsRunning(!isRunning)}
            className="px-12 py-6 text-lg"
          >
            {isRunning ? 'Pausar' : 'Iniciar'}
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              setIsRunning(false);
              setTimeLeft(sessionType === 'work' ? workDuration * 60 : breakDuration * 60);
            }}
            className="px-12 py-6 text-lg"
          >
            Resetar
          </Button>
        </div>

        {/* Sessions Completed */}
        <div className="text-xl text-muted-foreground">
          Sessões Completadas: <span className="text-accent font-bold">{sessionsCompleted}</span>
        </div>
      </div>

      {/* Bottom Info */}
      <div className="absolute bottom-4 text-center text-muted-foreground text-sm">
        <p>Modo Foco Total - Sem distrações</p>
        <p>Pressione ESC para sair da tela cheia</p>
      </div>
    </div>
  );
}
