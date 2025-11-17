import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Layout from '@/components/Layout';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';

type SessionType = 'work' | 'break';

export default function Pomodoro() {
  const [sessionType, setSessionType] = useState<SessionType>('work');
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [workDuration, setWorkDuration] = useState(25);
  const [breakDuration, setBreakDuration] = useState(5);

  const totalTime = sessionType === 'work' ? workDuration * 60 : breakDuration * 60;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;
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
      if (soundEnabled) {
        playSound();
      }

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
  }, [isRunning, timeLeft, sessionType, soundEnabled, workDuration, breakDuration]);

  const playSound = () => {
    // Simple beep sound using Web Audio API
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

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(sessionType === 'work' ? workDuration * 60 : breakDuration * 60);
  };

  const handleSessionChange = (type: SessionType) => {
    setIsRunning(false);
    setSessionType(type);
    setTimeLeft(type === 'work' ? workDuration * 60 : breakDuration * 60);
  };

  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Pomodoro</h1>
          <p className="text-muted-foreground">
            Estude com foco usando a técnica Pomodoro
          </p>
        </div>

        {/* Main Timer */}
        <div className="flex justify-center mb-8">
          <div className="relative w-64 h-64">
            {/* Circular Progress */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-border"
              />
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={`${(progress / 100) * 565.48} 565.48`}
                className="text-accent transition-all duration-300"
              />
            </svg>

            {/* Timer Display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-6xl font-bold text-foreground">
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </div>
              <div className="text-lg text-muted-foreground mt-2">
                {sessionType === 'work' ? 'Estude' : 'Descanse'}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4 mb-8">
          <Button
            size="lg"
            onClick={() => setIsRunning(!isRunning)}
            className="gap-2"
          >
            {isRunning ? (
              <>
                <Pause className="w-5 h-5" />
                Pausar
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Iniciar
              </>
            )}
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={handleReset}
            className="gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Resetar
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="gap-2"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-5 h-5" />
                Som On
              </>
            ) : (
              <>
                <VolumeX className="w-5 h-5" />
                Som Off
              </>
            )}
          </Button>
        </div>

        {/* Focus Mode Button */}
        <div className="flex justify-center mb-8">
          <a href="/focus">
            <Button
              size="lg"
              className="gap-2 bg-accent hover:bg-accent/90"
            >
              Modo Foco Total
            </Button>
          </a>
        </div>

        {/* Session Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          <Button
            variant={sessionType === 'work' ? 'default' : 'outline'}
            onClick={() => handleSessionChange('work')}
          >
            Estude ({workDuration}m)
          </Button>
          <Button
            variant={sessionType === 'break' ? 'default' : 'outline'}
            onClick={() => handleSessionChange('break')}
          >
            Descanse ({breakDuration}m)
          </Button>
        </div>

        {/* Stats and Settings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Estatísticas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Sessões Completadas</p>
                  <p className="text-3xl font-bold text-accent">{sessionsCompleted}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tempo Total de Estudo</p>
                  <p className="text-2xl font-bold text-foreground">
                    {Math.floor((sessionsCompleted * workDuration) / 60)}h{' '}
                    {(sessionsCompleted * workDuration) % 60}m
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Configurações</CardTitle>
              <CardDescription>Personalize seus intervalos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Duração de Estudo: {workDuration} minutos
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="60"
                    value={workDuration}
                    onChange={(e) => {
                      setWorkDuration(parseInt(e.target.value));
                      if (sessionType === 'work' && !isRunning) {
                        setTimeLeft(parseInt(e.target.value) * 60);
                      }
                    }}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Duração de Pausa: {breakDuration} minutos
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="30"
                    value={breakDuration}
                    onChange={(e) => {
                      setBreakDuration(parseInt(e.target.value));
                      if (sessionType === 'break' && !isRunning) {
                        setTimeLeft(parseInt(e.target.value) * 60);
                      }
                    }}
                    className="w-full"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
