import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

const MCP_URL = 'https://flowstarter-templates-aqg3t.sevalla.app/mcp'

interface Template {
  name: string
  slug: string
  description: string
  useCase: string
  features: string[]
  techStack: string[]
  fileCount: number
  linesOfCode: number
}

// Fetch templates from MCP
async function getTemplates(): Promise<Template[]> {
  const response = await fetch(MCP_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json, text/event-stream',
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: {
        name: 'list_templates',
        arguments: {},
      },
    }),
  })

  const text = await response.text()
  
  // Parse Server-Sent Events format
  const lines = text.split('\n')
  let jsonData = ''
  
  for (const line of lines) {
    if (line.startsWith('data: ')) {
      jsonData = line.substring(6)
      break
    }
  }
  
  if (!jsonData) {
    throw new Error('No data found in response')
  }
  
  const result = JSON.parse(jsonData)
  return result.result.content[0].text ? JSON.parse(result.result.content[0].text).templates : []
}

export const Route = createFileRoute('/')({
  component: Home,
  loader: async () => {
    const templates = await getTemplates()
    return { templates }
  },
})

function Home() {
  const { templates } = Route.useLoaderData()
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-primary-light text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Flowstarter Templates</h1>
          <p className="text-xl text-white/90">
            Premium, production-ready website templates built with modern web technologies
          </p>
        </div>
      </header>
      {/* Templates Grid */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template: Template) => (
            <div
              key={template.slug}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              onClick={() => setSelectedTemplate(template.slug)}
            >
              {/* Thumbnail */}
              <div className="relative h-64 bg-gradient-to-br from-slate-100 to-slate-200">
                <img
                  src={`https://flowstarter-templates-aqg3t.sevalla.app/api/templates/${template.slug}/thumbnail`}
                  alt={template.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-slate-800">{template.name}</h3>
                <p className="text-sm text-primary font-semibold mb-3">{template.useCase}</p>
                <p className="text-slate-600 mb-4">{template.description}</p>

                {/* Stats */}
                <div className="flex justify-between text-sm text-slate-500 mb-4">
                  <span>{template.fileCount} files</span>
                  <span>{template.linesOfCode.toLocaleString()} LOC</span>
                </div>

                {/* Features */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {template.features.slice(0, 3).map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                    {template.features.length > 3 && (
                      <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">
                        +{template.features.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {template.techStack.slice(0, 4).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="px-6 pb-6">
                <button className="w-full bg-gradient-to-r from-primary to-primary-light text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Preview Modal */}
      {selectedTemplate && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedTemplate(null)}
        >
          <div
            className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-3xl font-bold">
                  {templates.find((t: Template) => t.slug === selectedTemplate)?.name}
                </h2>
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="text-slate-500 hover:text-slate-700 text-2xl"
                >
                  ×
                </button>
              </div>
              <img
                src={`https://flowstarter-templates-aqg3t.sevalla.app/api/templates/${selectedTemplate}/preview`}
                alt="Template preview"
                className="w-full rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-400">
            Built with ❤️ using{' '}
            <a href="https://flowstarter.app" className="text-primary-light hover:underline">
              Flowstarter
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
