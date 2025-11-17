import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Layout from '@/components/Layout';
import { Bell, Moon, Sun, RotateCcw, Save } from 'lucide-react';

export default function Settings() {
  const [settings, setSettings] = useState({
    userName: 'Estudante',
    email: 'estudante@example.com',
    theme: 'light' as 'light' | 'dark',
    pomodoroWork: 25,
    pomodoroBreak: 5,
    notifications: true,
    soundEnabled: true,
  });

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem('studyAppSettings', JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    setSettings({
      userName: 'Estudante',
      email: 'estudante@example.com',
      theme: 'light',
      pomodoroWork: 25,
      pomodoroBreak: 5,
      notifications: true,
      soundEnabled: true,
    });
  };

  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Configurações</h1>
          <p className="text-muted-foreground">
            Personalize sua experiência no Study App
          </p>
        </div>

        {/* Notification */}
        {saved && (
          <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg">
            ✓ Configurações salvas com sucesso!
          </div>
        )}

        {/* Profile Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Perfil</CardTitle>
            <CardDescription>Informações pessoais</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Nome
              </label>
              <Input
                value={settings.userName}
                onChange={(e) =>
                  setSettings({ ...settings, userName: e.target.value })
                }
                placeholder="Seu nome"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Email
              </label>
              <Input
                type="email"
                value={settings.email}
                onChange={(e) =>
                  setSettings({ ...settings, email: e.target.value })
                }
                placeholder="seu@email.com"
              />
            </div>
          </CardContent>
        </Card>

        {/* Appearance Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Aparência</CardTitle>
            <CardDescription>Customize a aparência do aplicativo</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-3 block">
                Tema
              </label>
              <div className="flex gap-4">
                <button
                  onClick={() => setSettings({ ...settings, theme: 'light' })}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                    settings.theme === 'light'
                      ? 'border-accent bg-accent/10'
                      : 'border-border hover:border-accent/50'
                  }`}
                >
                  <Sun className="w-5 h-5" />
                  Claro
                </button>
                <button
                  onClick={() => setSettings({ ...settings, theme: 'dark' })}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                    settings.theme === 'dark'
                      ? 'border-accent bg-accent/10'
                      : 'border-border hover:border-accent/50'
                  }`}
                >
                  <Moon className="w-5 h-5" />
                  Escuro
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pomodoro Settings */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Pomodoro</CardTitle>
            <CardDescription>Configure seus intervalos de estudo</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Duração de Estudo: {settings.pomodoroWork} minutos
              </label>
              <input
                type="range"
                min="5"
                max="60"
                value={settings.pomodoroWork}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    pomodoroWork: parseInt(e.target.value),
                  })
                }
                className="w-full"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Duração de Pausa: {settings.pomodoroBreak} minutos
              </label>
              <input
                type="range"
                min="1"
                max="30"
                value={settings.pomodoroBreak}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    pomodoroBreak: parseInt(e.target.value),
                  })
                }
                className="w-full"
              />
            </div>
          </CardContent>
        </Card>

        {/* Notifications Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Notificações</CardTitle>
            <CardDescription>Gerencie suas preferências de notificações</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-accent" />
                <div>
                  <p className="font-medium text-foreground">
                    Notificações Gerais
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Receba lembretes de estudo
                  </p>
                </div>
              </div>
              <button
                onClick={() =>
                  setSettings({
                    ...settings,
                    notifications: !settings.notifications,
                  })
                }
                className={`w-12 h-6 rounded-full transition-all ${
                  settings.notifications ? 'bg-accent' : 'bg-border'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-all ${
                    settings.notifications ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Sun className="w-5 h-5 text-accent" />
                <div>
                  <p className="font-medium text-foreground">Som Ativado</p>
                  <p className="text-sm text-muted-foreground">
                    Toque ao completar sessão
                  </p>
                </div>
              </div>
              <button
                onClick={() =>
                  setSettings({
                    ...settings,
                    soundEnabled: !settings.soundEnabled,
                  })
                }
                className={`w-12 h-6 rounded-full transition-all ${
                  settings.soundEnabled ? 'bg-accent' : 'bg-border'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-all ${
                    settings.soundEnabled ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button onClick={handleSave} className="gap-2 flex-1">
            <Save className="w-4 h-4" />
            Salvar Configurações
          </Button>
          <Button
            variant="outline"
            onClick={handleReset}
            className="gap-2 flex-1"
          >
            <RotateCcw className="w-4 h-4" />
            Restaurar Padrões
          </Button>
        </div>

        {/* About Section */}
        <Card className="mt-8 bg-muted/50">
          <CardHeader>
            <CardTitle className="text-base">Sobre Study App</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                <strong>Versão:</strong> 1.0.0
              </p>
              <p>
                <strong>Desenvolvido com:</strong> React 19 + Tailwind CSS 4
              </p>
              <p>
                <strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-BR')}
              </p>
              <p className="pt-2">
                Study App é um aplicativo web para ajudar estudantes a aprender melhor
                usando técnicas reais de estudo, acompanhamento inteligente e organização
                de anotações.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
