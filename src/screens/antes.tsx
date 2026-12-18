import { IconMoodSmile, IconPlus, IconSend, IconSparkles } from '@tabler/icons-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Badge, Button, Card, Input } from '../components'

export const title = 'Asistente (antes)'

type Message = {
  id: number
  author: 'user' | 'assistant'
  text: string
  time: string
}

const exampleHistory: Message[] = [
  {
    id: 1,
    author: 'assistant',
    text: 'Hola, soy tu asistente de Órbita. ¿Cómo te sientes hoy?',
    time: '09:41',
  },
  {
    id: 2,
    author: 'user',
    text: 'Un poco cansada. Esta semana he dormido mal y me cuesta concentrarme.',
    time: '09:42',
  },
  {
    id: 3,
    author: 'assistant',
    text: 'Gracias por contármelo. Dormir mal varios días seguidos puede afectar a la energía y a la concentración. ¿Quieres que lo apunte en tus notas para comentarlo en tu próxima cita con medicina general?',
    time: '09:42',
  },
  {
    id: 4,
    author: 'user',
    text: 'Sí, por favor.',
    time: '09:43',
  },
  {
    id: 5,
    author: 'assistant',
    text: 'Hecho. Lo he añadido a tus notas. Tu próxima cita es el jueves 4 de diciembre a las 10:30.',
    time: '09:43',
  },
]

const suggestions = ['Hoy estoy con poca energía', 'He dormido mal esta semana', 'Quiero preparar mi próxima cita']

const exampleReply =
  'Gracias por contármelo. ¿Quieres que lo apunte en tus notas para comentarlo en tu próxima cita?'

function now() {
  return new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.author === 'user'

  return (
    <li className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <span className="mb-5 flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
          <IconSparkles size={18} aria-hidden="true" />
        </span>
      )}
      <div className={`flex max-w-[85%] flex-col gap-1 sm:max-w-[70%] ${isUser ? 'items-end' : 'items-start'}`}>
        <p
          className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
            isUser ? 'rounded-br-sm bg-brand-400 text-brand-950' : 'rounded-bl-sm bg-sand-100 text-sand-900'
          }`}
        >
          <span className="sr-only">{isUser ? 'Tú: ' : 'Asistente: '}</span>
          {message.text}
        </p>
        <span className="px-1 text-xs text-sand-500">{message.time}</span>
      </div>
    </li>
  )
}

function TypingIndicator() {
  return (
    <li className="flex items-end gap-2">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
        <IconSparkles size={18} aria-hidden="true" />
      </span>
      <p className="flex gap-1 rounded-2xl rounded-bl-sm bg-sand-100 px-4 py-3.5">
        <span className="sr-only">El asistente está escribiendo…</span>
        <span className="size-1.5 animate-bounce rounded-full bg-sand-400" />
        <span className="size-1.5 animate-bounce rounded-full bg-sand-400 [animation-delay:150ms]" />
        <span className="size-1.5 animate-bounce rounded-full bg-sand-400 [animation-delay:300ms]" />
      </p>
    </li>
  )
}

function EmptyState({ onSuggestion }: { onSuggestion: (text: string) => void }) {
  return (
    <div className="flex flex-1 items-center justify-center py-10">
      <Card className="w-full max-w-md text-center">
        <div className="flex flex-col items-center gap-4 py-4">
          <span className="flex size-14 items-center justify-center rounded-full bg-brand-50 text-brand-700">
            <IconMoodSmile size={30} aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-sand-900">¿Cómo te sientes hoy?</h2>
            <p className="text-sm text-sand-600">
              Cuéntale al asistente cómo estás. Puede ayudarte a ordenar lo que sientes y a preparar tus citas.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {suggestions.map((text) => (
              <Button key={text} variant="secondary" size="sm" onClick={() => onSuggestion(text)}>
                {text}
              </Button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}

export default function Antes() {
  const [messages, setMessages] = useState<Message[]>(exampleHistory)
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const replyTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, typing])

  useEffect(() => () => window.clearTimeout(replyTimer.current), [])

  function send(text: string) {
    const clean = text.trim()
    if (!clean || typing) return

    setMessages((list) => [...list, { id: Date.now(), author: 'user', text: clean, time: now() }])
    setDraft('')
    setTyping(true)

    // Respuesta de ejemplo: todavía no hay un agente de IA conectado.
    replyTimer.current = window.setTimeout(() => {
      setMessages((list) => [...list, { id: Date.now(), author: 'assistant', text: exampleReply, time: now() }])
      setTyping(false)
    }, 1200)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    send(draft)
  }

  function startNewConversation() {
    window.clearTimeout(replyTimer.current)
    setTyping(false)
    setMessages([])
    setDraft('')
  }

  const isEmpty = messages.length === 0 && !typing

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 sm:px-8">
      <header className="flex items-center justify-between gap-4 border-b border-sand-200 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-400 text-brand-950">
            <IconSparkles size={22} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-base font-semibold">Asistente</h1>
              <Badge tone="info" size="sm">
                IA
              </Badge>
            </div>
            <p className="truncate text-sm text-sand-600">Habla sobre cómo te sientes</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          icon={IconPlus}
          onClick={startNewConversation}
          disabled={isEmpty}
          className="shrink-0 whitespace-nowrap"
        >
          Nueva conversación
        </Button>
      </header>

      {isEmpty ? (
        <EmptyState onSuggestion={send} />
      ) : (
        <ol aria-label="Mensajes" aria-live="polite" className="flex flex-1 flex-col gap-4 py-6">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          {typing && <TypingIndicator />}
        </ol>
      )}
      <div ref={endRef} />

      <form
        onSubmit={handleSubmit}
        className="sticky bottom-0 -mx-4 space-y-2 border-t border-sand-200 bg-white px-4 pt-3 pb-4 sm:-mx-8 sm:px-8"
      >
        <div className="flex items-end gap-2">
          <Input
            label="Escribe al asistente"
            placeholder="Por ejemplo: hoy me duele la cabeza"
            autoComplete="off"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="flex-1"
          />
          <Button type="submit" icon={IconSend} disabled={!draft.trim() || typing}>
            Enviar
          </Button>
        </div>
        <p className="text-xs text-sand-500">
          El asistente no sustituye a tu médico. Si es una urgencia, llama al 112.
        </p>
      </form>
    </div>
  )
}
