import { Tldraw, createShapeId, Editor } from '@tldraw/tldraw'
import '@tldraw/tldraw/tldraw.css'
import { useCallback } from 'react'

interface CanvasShape {
  id: string
  type: string
  x: number
  y: number
  props: Record<string, unknown>
}

interface CanvasData {
  type: string
  topic: string
  shapes: CanvasShape[]
}

export default function App() {
  const handleMount = useCallback((editor: Editor) => {
    // Load canvas data from public/canvas-data.json
    fetch('/canvas-data.json')
      .then((res) => {
        if (!res.ok) {
          console.log('No canvas-data.json found — starting with empty canvas')
          return null
        }
        return res.json()
      })
      .then((data: CanvasData | null) => {
        if (!data || !data.shapes || data.shapes.length === 0) return

        // Create geo shapes first
        const geoShapes = data.shapes
          .filter((s) => s.type === 'geo')
          .map((s) => ({
            id: createShapeId(s.id.replace('shape:', '')),
            type: 'geo' as const,
            x: s.x,
            y: s.y,
            props: s.props,
          }))

        if (geoShapes.length > 0) {
          editor.createShapes(geoShapes)
        }

        // Create arrow shapes (bindings reference geo shapes)
        const arrowShapes = data.shapes
          .filter((s) => s.type === 'arrow')
          .map((s) => {
            const props = s.props as Record<string, unknown>
            const start = props.start as { boundShapeId?: string } | undefined
            const end = props.end as { boundShapeId?: string } | undefined
            return {
              id: createShapeId(s.id.replace('shape:', '')),
              type: 'arrow' as const,
              x: s.x,
              y: s.y,
              props: {
                ...props,
                start: start?.boundShapeId
                  ? { type: 'binding' as const, boundShapeId: createShapeId(start.boundShapeId.replace('shape:', '')) }
                  : { type: 'point' as const, x: 0, y: 0 },
                end: end?.boundShapeId
                  ? { type: 'binding' as const, boundShapeId: createShapeId(end.boundShapeId.replace('shape:', '')) }
                  : { type: 'point' as const, x: 100, y: 0 },
              },
            }
          })

        if (arrowShapes.length > 0) {
          editor.createShapes(arrowShapes)
        }

        if (geoShapes.length > 0) {
          editor.zoomToFit({ animation: { duration: 400 } })
        }
      })
      .catch((err) => {
        console.warn('Failed to load canvas data:', err)
      })
  }, [])

  return (
    <div style={{ position: 'fixed', inset: 0 }}>
      <Tldraw onMount={handleMount} />
    </div>
  )
}
