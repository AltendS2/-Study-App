import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Techniques from "./pages/Techniques";
import Notes from "./pages/Notes";
import Flashcards from "./pages/Flashcards";
import Pomodoro from "./pages/Pomodoro";
import Progress from "./pages/Progress";
import Settings from "./pages/Settings";
import FocusMode from "./pages/FocusMode";
import Library from "./pages/Library";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/techniques" component={Techniques} />
      <Route path="/notes" component={Notes} />
      <Route path="/flashcards" component={Flashcards} />
      <Route path="/pomodoro" component={Pomodoro} />
      <Route path="/focus" component={FocusMode} />
      <Route path="/library" component={Library} />
      <Route path="/progress" component={Progress} />
      <Route path="/settings" component={Settings} />
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
