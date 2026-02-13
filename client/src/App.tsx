import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Journey from "./pages/Journey";
import StageDetail from "./pages/StageDetail";
import Landmarks from "./pages/Landmarks";
import Experiences from "./pages/Experiences";
import Brochure from "./pages/Brochure";
import About from "./pages/About";
import Certificate from "./pages/Certificate";
import { AIGuide } from "./components/AIGuide";
import { ARViewer } from "./components/ARViewer";
import { SpecialModes } from "./components/SpecialModes";
import { updateMetaTags } from "./lib/seo";
import { useState, useEffect } from "react";

function Router() {
  const [language, setLanguage] = useState<'ar' | 'en'>('ar');
  const [currentMode, setCurrentMode] = useState<'night' | 'kids' | 'advanced' | null>(null);
  const [showAR, setShowAR] = useState(false);

  useEffect(() => {
    updateMetaTags(language);
  }, [language]);

  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path="/" component={() => <Home language={language} onLanguageChange={setLanguage} />} />
      <Route path="/journey" component={() => <Journey language={language} onLanguageChange={setLanguage} />} />
      <Route path="/stage/:id" component={() => <StageDetail language={language} onLanguageChange={setLanguage} />} />
      <Route path="/landmarks" component={() => <Landmarks language={language} onLanguageChange={setLanguage} />} />
      <Route path="/experiences" component={() => <Experiences language={language} onLanguageChange={setLanguage} />} />
      <Route path="/brochure" component={() => <Brochure language={language} onLanguageChange={setLanguage} />} />
      <Route path="/about" component={() => <About language={language} onLanguageChange={setLanguage} />} />
      <Route path="/certificate" component={() => <Certificate language={language} onLanguageChange={setLanguage} />} />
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
  const [language] = useState<'ar' | 'en'>('ar');
  const [currentMode, setCurrentMode] = useState<'night' | 'kids' | 'advanced' | null>(null);
  const [showAR, setShowAR] = useState(false);

  useEffect(() => {
    updateMetaTags(language);
  }, [language]);

  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
          <AIGuide language={language} />
          <SpecialModes language={language} onModeSelect={setCurrentMode} />
          {showAR && (
            <ARViewer
              stageId="1"
              stageName={language === 'ar' ? 'غار ثور' : 'Cave of Thawr'}
              language={language}
              onClose={() => setShowAR(false)}
            />
          )}
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
