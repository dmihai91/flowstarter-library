import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'

const API_BASE_URL = typeof window !== 'undefined' ? window.location.origin : ''
const MCP_URL = `${API_BASE_URL}/mcp`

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

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  const [templates, setTemplates] = useState<Template[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)

  useEffect(() => {
    fetchTemplates()
  }, [])

  async function fetchTemplates() {
    try {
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
      const content = result.result.content[0].text
      const data = JSON.parse(content)
      setTemplates(data.templates)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load templates')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading templates...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-red-600">
          <p>Error: {error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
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
          {templates.map((template) => (
            <div
              key={template.slug}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              onClick={() => setSelectedTemplate(template.slug)}
            >
              <div className="relative h-64 bg-gradient-to-br from-slate-100 to-slate-200">
                <img
                  src={`${API_BASE_URL}/api/templates/${template.slug}/thumbnail`}
                  alt={template.name}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.currentTarget.style.display = 'none' }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-slate-800">{template.name}</h3>
                <p className="text-sm text-blue-600 font-semibold mb-3">{template.useCase}</p>
                <p className="text-slate-600 mb-4">{template.description}</p>
                <div className="flex justify-between text-sm text-slate-500 mb-4">
                  <span>{template.fileCount} files</span>
                  <span>{template.linesOfCode.toLocaleString()} LOC</span>
                </div>
                <div className="mb-4 flex flex-wrap gap-2">
                  {template.features.slice(0, 3).map((feature, idx) => (
                    <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded-full">
                      {feature}
                    </span>
                  ))}
                  {template.features.length > 3 && (
                    <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">
                      +{template.features.length - 3} more
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {template.techStack.slice(0, 4).map((tech, idx) => (
                    <span key={idx} className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="px-6 pb-6">
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity">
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
                  {templates.find(t => t.slug === selectedTemplate)?.name}
                </h2>
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="text-slate-500 hover:text-slate-700 text-2xl"
                >
                  ×
                </button>
              </div>
              <img
                src={`${API_BASE_URL}/api/templates/${selectedTemplate}/preview`}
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
            Built with ❤️ using <a href="https://flowstarter.app" className="text-purple-400 hover:underline">Flowstarter</a>
          </p>
        </div>
      </footer>
    </div>
  )
}
