import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(deploy)/up')({
  server: {
    handlers: {
      GET: () => new Response('OK'),
    },
  },
})
