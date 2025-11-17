import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Layout from '@/components/Layout';
import { Plus, Trash2, Download, FileText, Video, Link as LinkIcon, Folder } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface LibraryItem {
  id: string;
  name: string;
  type: 'pdf' | 'video' | 'link' | 'note';
  url?: string;
  folder: string;
  addedAt: Date;
}

export default function Library() {
  const [items, setItems] = useState<LibraryItem[]>([
    {
      id: '1',
      name: 'Apostila de Biologia',
      type: 'pdf',
      folder: 'PDFs',
      addedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    },
    {
      id: '2',
      name: 'Aula de Física - Cinemática',
      type: 'video',
      url: 'https://example.com/video',
      folder: 'Vídeos',
      addedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    },
    {
      id: '3',
      name: 'Khan Academy - Matemática',
      type: 'link',
      url: 'https://www.khanacademy.org',
      folder: 'Links',
      addedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    },
  ]);

  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [newItem, setNewItem] = useState({
    name: '',
    type: 'pdf' as 'pdf' | 'video' | 'link' | 'note',
    url: '',
    folder: 'PDFs',
  });

  const folders = ['PDFs', 'Vídeos', 'Resumos', 'Links'];
  const folderColors: Record<string, string> = {
    PDFs: 'bg-red-100 text-red-600',
    Vídeos: 'bg-purple-100 text-purple-600',
    Resumos: 'bg-blue-100 text-blue-600',
    Links: 'bg-green-100 text-green-600',
  };

  const folderIcons: Record<string, React.ReactNode> = {
    PDFs: <FileText className="w-6 h-6" />,
    Vídeos: <Video className="w-6 h-6" />,
    Resumos: <FileText className="w-6 h-6" />,
    Links: <LinkIcon className="w-6 h-6" />,
  };

  const getItemIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return <FileText className="w-5 h-5 text-red-600" />;
      case 'video':
        return <Video className="w-5 h-5 text-purple-600" />;
      case 'link':
        return <LinkIcon className="w-5 h-5 text-green-600" />;
      default:
        return <FileText className="w-5 h-5" />;
    }
  };

  const handleAddItem = () => {
    if (newItem.name.trim()) {
      setItems([
        {
          id: Date.now().toString(),
          name: newItem.name,
          type: newItem.type,
          url: newItem.url || undefined,
          folder: newItem.folder,
          addedAt: new Date(),
        },
        ...items,
      ]);
      setNewItem({
        name: '',
        type: 'pdf',
        url: '',
        folder: 'PDFs',
      });
    }
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const filteredItems = selectedFolder
    ? items.filter((item) => item.folder === selectedFolder)
    : items;

  if (selectedFolder) {
    return (
      <Layout>
        <div className="container py-8">
          <Button
            variant="outline"
            onClick={() => setSelectedFolder(null)}
            className="mb-6"
          >
            ← Voltar
          </Button>

          <h1 className="text-3xl font-bold text-foreground mb-2">{selectedFolder}</h1>
          <p className="text-muted-foreground mb-6">
            {filteredItems.length} item(ns) nesta pasta
          </p>

          {filteredItems.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Nenhum arquivo nesta pasta
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredItems.map((item) => (
                <Card key={item.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        {getItemIcon(item.type)}
                        <div>
                          <CardTitle className="text-lg">{item.name}</CardTitle>
                          <CardDescription className="text-xs">
                            {item.addedAt.toLocaleDateString('pt-BR')}
                          </CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      {item.url && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => window.open(item.url, '_blank')}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Abrir
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteItem(item.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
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
            <h1 className="text-3xl font-bold text-foreground mb-2">Biblioteca</h1>
            <p className="text-muted-foreground">
              Organize seus PDFs, vídeos, resumos e links úteis
            </p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Adicionar Item
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Adicionar à Biblioteca</DialogTitle>
                <DialogDescription>
                  Adicione um novo recurso de estudo
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Nome
                  </label>
                  <Input
                    placeholder="Ex: Apostila de Biologia"
                    value={newItem.name}
                    onChange={(e) =>
                      setNewItem({ ...newItem, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Tipo
                  </label>
                  <select
                    value={newItem.type}
                    onChange={(e) =>
                      setNewItem({
                        ...newItem,
                        type: e.target.value as 'pdf' | 'video' | 'link' | 'note',
                      })
                    }
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                  >
                    <option value="pdf">PDF</option>
                    <option value="video">Vídeo</option>
                    <option value="link">Link</option>
                    <option value="note">Nota</option>
                  </select>
                </div>
                {(newItem.type === 'link' || newItem.type === 'video') && (
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      URL
                    </label>
                    <Input
                      placeholder="https://example.com"
                      value={newItem.url}
                      onChange={(e) =>
                        setNewItem({ ...newItem, url: e.target.value })
                      }
                    />
                  </div>
                )}
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Pasta
                  </label>
                  <select
                    value={newItem.folder}
                    onChange={(e) =>
                      setNewItem({ ...newItem, folder: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                  >
                    {folders.map((folder) => (
                      <option key={folder} value={folder}>
                        {folder}
                      </option>
                    ))}
                  </select>
                </div>
                <Button onClick={handleAddItem} className="w-full">
                  Adicionar
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Folders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {folders.map((folder) => {
            const count = items.filter((item) => item.folder === folder).length;
            return (
              <button
                key={folder}
                onClick={() => setSelectedFolder(folder)}
                className="text-left"
              >
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardHeader>
                    <div className={`p-3 rounded-lg w-fit mb-4 ${folderColors[folder]}`}>
                      {folderIcons[folder]}
                    </div>
                    <CardTitle>{folder}</CardTitle>
                    <CardDescription>{count} item(ns)</CardDescription>
                  </CardHeader>
                </Card>
              </button>
            );
          })}
        </div>

        {/* Recent Items */}
        <Card>
          <CardHeader>
            <CardTitle>Itens Recentes</CardTitle>
            <CardDescription>Últimos arquivos adicionados</CardDescription>
          </CardHeader>
          <CardContent>
            {items.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                Nenhum item na biblioteca ainda
              </p>
            ) : (
              <div className="space-y-3">
                {items.slice(0, 5).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      {getItemIcon(item.type)}
                      <div>
                        <p className="font-medium text-foreground">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.folder}</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteItem(item.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
