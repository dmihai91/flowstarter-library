import { useState, useEffect, useRef } from "react";
import {
  Layers,
  AlertTriangle,
  X,
  Zap,
  Code2,
  ExternalLink,
  Check,
  Monitor,
  Smartphone,
  ChevronRight,
  Search,
} from "lucide-react";
import { ThemeProvider, useTheme } from "./components/theme-provider";
import { ModeToggle } from "./components/mode-toggle";

interface Template {
  slug: string;
  displayName: string;
  description: string;
  category: string;
  useCase: string[];
  fileCount: number;
  totalLOC: number;
}

// Available preview themes
const previewThemes = [
  {
    id: "modern",
    name: "Modern",
    description: "Blue & Indigo gradients",
    colors: ["#2563eb", "#4f46e5"],
  },
  {
    id: "vibrant",
    name: "Vibrant",
    description: "Rose & Orange energy",
    colors: ["#f43f5e", "#f97316"],
  },
  {
    id: "ocean",
    name: "Ocean",
    description: "Cyan & Blue calmness",
    colors: ["#06b6d4", "#3b82f6"],
  },
  {
    id: "forest",
    name: "Forest",
    description: "Emerald & Green nature",
    colors: ["#10b981", "#16a34a"],
  },
  {
    id: "midnight",
    name: "Midnight",
    description: "Deep Indigo dark mode",
    colors: ["#312e81", "#1e1b4b"],
  },
  {
    id: "sunset",
    name: "Sunset",
    description: "Orange & Pink warmth",
    colors: ["#f97316", "#db2777"],
  },
  {
    id: "minimalist",
    name: "Minimalist",
    description: "Monochrome clean",
    colors: ["#18181b", "#52525b"],
  },
  {
    id: "pastel",
    name: "Pastel",
    description: "Soft Purple & Pink",
    colors: ["#e9d5ff", "#fbcfe8"],
  },
];

function TemplateCard({
  template,
  onClick,
}: {
  template: Template;
  onClick: () => void;
}) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    setImageLoaded(false);
  }, [resolvedTheme]);

  return (
    <div
      className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-indigo-500/10 dark:hover:shadow-indigo-900/20 transition-all duration-300 flex flex-col h-full cursor-pointer"
      onClick={onClick}
    >
      <div className="relative w-full aspect-video bg-slate-100 dark:bg-slate-950 overflow-hidden">
        <img
          src={`/api/templates/${template.slug}/thumbnail?theme=${resolvedTheme}`}
          alt={template.displayName}
          className={`w-full h-full object-cover transition-opacity duration-500 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setImageLoaded(true)}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-slate-300 dark:border-slate-700 border-t-indigo-500 rounded-full animate-spin" />
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-white/80 dark:bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
          <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-full font-medium text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg hover:bg-indigo-700 flex items-center gap-2">
            Preview Template <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-bold text-slate-900 dark:text-white text-lg tracking-tight mb-2">
          {template.displayName}
        </h3>

        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {template.description}
        </p>
      </div>
    </div>
  );
}

function ThemeDropdown({
  value,
  onChange,
}: {
  value: string;
  onChange: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const selectedTheme =
    previewThemes.find((t) => t.id === value) || previewThemes[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 transition-colors shadow-sm"
      >
        <div className="flex -space-x-1">
          {selectedTheme.colors.map((color, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-full border border-white dark:border-slate-800 shadow-sm"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <span>{selectedTheme.name}</span>
      </button>

      {open && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-100">
          <div className="p-2">
            <p className="text-xs text-slate-500 font-medium px-2 py-1 uppercase tracking-wider">
              Select Theme
            </p>
            {previewThemes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => {
                  onChange(theme.id);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  value === theme.id
                    ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <div className="flex -space-x-1 flex-shrink-0">
                  {theme.colors.map((color, i) => (
                    <div
                      key={i}
                      className="w-4 h-4 rounded-full border border-white dark:border-slate-900 shadow-sm"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{theme.name}</p>
                </div>
                {value === theme.id && (
                  <Check className="w-4 h-4 text-indigo-500" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function AppContent() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(
    null
  );
  const [previewTheme, setPreviewTheme] = useState("modern");
  const [previewDevice, setPreviewDevice] = useState<
    "desktop" | "tablet" | "mobile"
  >("desktop");

  useEffect(() => {
    fetchTemplates();
  }, []);

  async function fetchTemplates() {
    try {
      const response = await fetch("/mcp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json, text/event-stream",
        },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "tools/call",
          params: { name: "list_templates", arguments: {} },
        }),
      });

      const text = await response.text();
      console.log('Raw response:', text);
      const lines = text.split(/\r?\n/);
      let jsonData = "";
      for (const line of lines) {
        if (line.startsWith("data: ")) {
          jsonData = line.substring(6);
          break;
        }
      }

      console.log('Parsed jsonData:', jsonData);
      if (!jsonData) throw new Error("No data found");
      const result = JSON.parse(jsonData);
      if (result.error) throw new Error(result.error.message);
      const content = result.result?.content?.[0]?.text;
      if (!content) throw new Error("Invalid response");

      setTemplates(JSON.parse(content).templates || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load templates");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-indigo-500/30 transition-colors duration-300">
      {/* Decorative Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-purple-200/20 dark:bg-purple-900/10 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-200/20 dark:bg-blue-900/10 rounded-full blur-3xl opacity-50"></div>
      </div>

      {/* Header */}
      <header className="border-b border-amber-200/60 dark:border-amber-900/60 bg-amber-50/70 dark:bg-slate-950/70 backdrop-blur-xl sticky top-0 z-40 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">
                Library Dev Tool
              </span>
              <span className="ml-2 text-xs font-medium text-amber-600 dark:text-amber-500 bg-amber-100 dark:bg-amber-900/30 px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">
                Internal Use Only
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/flowstarter/library"
              target="_blank"
              className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-white transition-colors hidden sm:flex items-center gap-1"
            >
              <Code2 className="w-4 h-4" />
              Repository
            </a>
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block"></div>
            <ModeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-16 relative">
        {/* Internal Tool Notice */}
        <div className="mb-8 p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/30 rounded-xl">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-500" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-amber-900 dark:text-amber-400 mb-1">
                Developer Tool - Internal Use Only
              </h3>
              <p className="text-xs text-amber-700 dark:text-amber-500/80 leading-relaxed">
                This is a development tool for previewing and testing template library assets. 
                Not intended for end users. For the public platform, visit{" "}
                <a href="https://flowstarter.app" target="_blank" className="underline hover:text-amber-900 dark:hover:text-amber-400">
                  flowstarter.app
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold mb-6 border border-slate-200 dark:border-slate-700">
            <Code2 className="w-3 h-3" />
            Template Library Assets
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-600 dark:from-white dark:via-slate-200 dark:to-slate-400 bg-clip-text text-transparent">
              Preview Library Templates
            </span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Internal development tool for viewing, comparing, and testing template assets. 
            Use this to verify builds, check responsive behavior, and validate theme support.
          </p>
          <div className="mt-6 flex items-center justify-center gap-4 text-sm text-slate-500 dark:text-slate-500">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              <span>Built templates</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-amber-500"></div>
              <span>Development assets</span>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-16 relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-slate-400" />
          </div>
          <input 
            type="text" 
            placeholder="Search templates..." 
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-indigo-500/5 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-slate-900 dark:text-white placeholder:text-slate-400"
          />
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-3 border-slate-200 dark:border-slate-800 border-t-indigo-500 rounded-full animate-spin" />
          </div>
        ) : error ? (
          <div className="text-center py-20 bg-white dark:bg-slate-900/50 rounded-3xl border border-red-100 dark:border-red-900/30 shadow-lg">
            <div className="w-12 h-12 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-6 h-6 text-red-500" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Failed to load templates</h3>
            <p className="text-slate-500 dark:text-slate-400">{error}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {templates.map((template) => (
              <TemplateCard
                key={template.slug}
                template={template}
                onClick={() => setSelectedTemplate(template)}
              />
            ))}
          </div>
        )}

        {/* Developer Footer */}
        {!loading && !error && (
          <footer className="mt-20 pt-12 border-t border-slate-200 dark:border-slate-800">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                  <Code2 className="w-4 h-4" />
                  Development Commands
                </h4>
                <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                  <div className="font-mono bg-slate-100 dark:bg-slate-900 p-2 rounded">
                    bun run build:templates
                  </div>
                  <div className="font-mono bg-slate-100 dark:bg-slate-900 p-2 rounded">
                    bun run build:showcase
                  </div>
                  <div className="font-mono bg-slate-100 dark:bg-slate-900 p-2 rounded">
                    docker-compose up
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  Repository Info
                </h4>
                <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <p>Templates: {templates.length}</p>
                  <p>Total Files: {templates.reduce((sum, t) => sum + t.fileCount, 0).toLocaleString()}</p>
                  <p>Total LOC: {templates.reduce((sum, t) => sum + t.totalLOC, 0).toLocaleString()}</p>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  Quick Links
                </h4>
                <div className="space-y-1.5 text-xs">
                  <a href="https://flowstarter.app" target="_blank" className="block text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400">
                    → Flowstarter Platform
                  </a>
                  <a href="https://github.com/flowstarter/library" target="_blank" className="block text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400">
                    → GitHub Repository
                  </a>
                  <a href="/api/templates" target="_blank" className="block text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400">
                    → MCP API Endpoint
                  </a>
                </div>
              </div>
            </div>
            <div className="text-center text-xs text-slate-500 dark:text-slate-600 py-4 border-t border-slate-200 dark:border-slate-800">
              <p>Flowstarter Library Development Tool • For internal use only</p>
            </div>
          </footer>
        )}
      </main>

      {/* Full Screen Preview Modal */}
      {selectedTemplate && (
        <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col animate-in fade-in duration-200">
          {/* Toolbar */}
          <div className="h-16 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-6 flex-shrink-0 shadow-lg z-10">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSelectedTemplate(null)}
                className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="h-6 w-px bg-slate-800" />
              <div className="flex flex-col">
                <h3 className="font-semibold text-sm text-white">{selectedTemplate.displayName}</h3>
                <span className="text-[10px] text-slate-400">Live Preview</span>
              </div>
            </div>

            {/* Device Toggle */}
            <div className="hidden md:flex bg-slate-950 rounded-xl p-1 border border-slate-800">
              <button
                onClick={() => setPreviewDevice("desktop")}
                className={`p-2 rounded-lg transition-all ${previewDevice === "desktop" ? "bg-slate-800 text-white shadow-sm" : "text-slate-500 hover:text-slate-300"}`}
                title="Desktop"
              >
                <Monitor className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPreviewDevice("tablet")}
                className={`p-2 rounded-lg transition-all ${previewDevice === "tablet" ? "bg-slate-800 text-white shadow-sm" : "text-slate-500 hover:text-slate-300"}`}
                title="Tablet"
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <div className="w-3 h-4 border border-current rounded-sm" />
                </div>
              </button>
              <button
                onClick={() => setPreviewDevice("mobile")}
                className={`p-2 rounded-lg transition-all ${previewDevice === "mobile" ? "bg-slate-800 text-white shadow-sm" : "text-slate-500 hover:text-slate-300"}`}
                title="Mobile"
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <ThemeDropdown value={previewTheme} onChange={setPreviewTheme} />
              <a
                href={`/api/templates/${selectedTemplate.slug}/live?theme=${previewTheme}`}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-white transition-colors shadow-lg hover:shadow-indigo-500/25 flex items-center gap-2 text-sm font-medium"
                title="Open in new tab"
              >
                Open <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Preview Area */}
          <div className="flex-1 bg-slate-950/50 flex items-center justify-center overflow-hidden relative p-8">
            <div
              className={`transition-all duration-500 bg-white shadow-2xl overflow-hidden ring-1 ring-white/10 ${
                previewDevice === "mobile"
                  ? "w-[375px] h-[667px] rounded-[3rem] border-[8px] border-slate-800 shadow-2xl"
                  : previewDevice === "tablet"
                    ? "w-[768px] h-[1024px] rounded-2xl border-[4px] border-slate-800 shadow-2xl"
                    : "w-full h-full rounded-xl border border-slate-800"
              }`}
            >
              <iframe
                key={`${selectedTemplate.slug}-${previewTheme}`}
                src={`/api/templates/${selectedTemplate.slug}/live?theme=${previewTheme}`}
                className="w-full h-full bg-white"
                title={`Preview of ${selectedTemplate.displayName}`}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            </div>

            {/* Fallback/Hint if iframe fails to connect (detected visually by user, difficult to detect in code) */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-none">
              <div className="bg-slate-900/90 backdrop-blur-md text-slate-400 text-xs px-4 py-2.5 rounded-full border border-slate-800 opacity-0 animate-[fadeIn_3s_ease-in_2s_forwards] shadow-xl flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
                Build templates with: <code className="bg-slate-800 px-2 py-0.5 rounded">bun run build:templates</code>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="flowstarter-theme">
      <AppContent />
    </ThemeProvider>
  );
}
