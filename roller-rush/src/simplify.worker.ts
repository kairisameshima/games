import { simplifierReady, simplify, type Indices, type Surface } from './simplify.ts'

const scope = self as unknown as { onmessage: (event: MessageEvent<Surface>) => void; postMessage(message: Indices | null, transfer: Transferable[]): void }

/** Answers every surface with its simplified one, or with nothing if that fails. */
scope.onmessage = async ({ data }) => {
  try {
    await simplifierReady
    // What comes out of the simplifier may be a view of its whole memory.
    const light = simplify(data).slice()
    scope.postMessage(light, [light.buffer])
  } catch (error) {
    console.warn('A shadow stays in full detail', error)
    scope.postMessage(null, [])
  }
}
