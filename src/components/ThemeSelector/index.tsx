import { useEffect, useState } from "react"
import { CandyCane, Check, Heart, Sparkles, X, type LucideIcon } from "lucide-react"
import { PublicDisplay } from "../PublicDisplay"
import type { SetupTheme } from "../theme"

type ThemeOption = {
  id: SetupTheme
  title: string
  detail: string
  icon: LucideIcon
}

type ThemeSelectorProps = {
  value: SetupTheme
  onChange: (theme: SetupTheme) => void
}

const themeOptions: ThemeOption[] = [
  {
    id: "classic",
    title: "Clásico",
    detail: "La esencia de siempre, limpia y equilibrada.",
    icon: Sparkles,
  },
  {
    id: "christmas",
    title: "Navidad",
    detail: "Luces, celebración y espíritu navideño en cada ronda.",
    icon: CandyCane,
  },
  {
    id: "valentines",
    title: "San Valentín",
    detail: "Un ambiente cálido para compartir respuestas y sorpresas.",
    icon: Heart,
  },
]

export function ThemeSelector({ value, onChange }: ThemeSelectorProps) {
  const [previewTheme, setPreviewTheme] = useState<SetupTheme | null>(null)

  useEffect(() => {
    if (!previewTheme) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [previewTheme])

  const previewState = {
    phase: "turn",
    roundIndex: 1,
    questionPrompt: "Menciona algo que llevas a una fiesta",
    revealed: [0, 1, 2],
    strikes: { blue: 1, red: 0 },
    strikeLimit: 3 as const,
    teams: [
      { name: "Equipo azul", players: ["Ana", "Luis"] },
      { name: "Equipo rojo", players: ["Sofía", "Diego"] },
    ] as [{ name: string; players: string[] }, { name: string; players: string[] }],
  }
  const previewAnswers = [
    { text: "Comida", points: 36 },
    { text: "Música", points: 24 },
    { text: "Amigos", points: 18 },
    { text: "Regalos", points: 12 },
    { text: "Bebidas", points: 7 },
    { text: "Juegos", points: 3 },
  ]
  const previewRoundPoints = previewAnswers.reduce(
    (total, answer, index) =>
      previewState.revealed.includes(index) ? total + answer.points : total,
    0
  )

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-6">
      <h2 className="mb-4 text-[11px] font-bold uppercase tracking-wide text-stone-900">
        Tema de la partida
      </h2>
      <div className="grid gap-2 sm:grid-cols-3">
        {themeOptions.map((option) => {
          const selected = value === option.id
          const Icon = option.icon
          return (
            <div
              key={option.id}
              role="button"
              tabIndex={0}
              aria-pressed={selected}
              onClick={() => onChange(option.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") onChange(option.id)
              }}
              className={`theme-preview-card relative flex min-h-28 cursor-pointer flex-col overflow-hidden rounded-xl border text-left transition ${selected ? "setup-selectable-card-selected border-emerald-700 bg-emerald-50" : "border-stone-200 bg-white hover:border-emerald-500"}`}
            >
              <span
                className="theme-preview-card-icon grid h-20 w-full shrink-0 place-items-center"
                data-theme={option.id}
              >
                <Icon size={25} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col justify-between p-3">
                <span className="min-w-0">
                  <b className="block text-sm font-bold text-stone-900">{option.title}</b>
                  <small className="mt-1 block text-xs leading-5 text-stone-500">
                    {option.detail}
                  </small>
                </span>
                <button
                  type="button"
                  className="mt-2 cursor-pointer self-end !text-[10px] !font-semibold !text-blue-600 underline underline-offset-4 transition hover:!text-blue-800"
                  onClick={(event) => {
                    event.stopPropagation()
                    setPreviewTheme(option.id)
                  }}
                >
                  Previsualizar
                </button>
              </span>
              <span
                className={`absolute right-3 top-3 grid size-4 place-items-center rounded-full border ${selected ? "border-emerald-700 bg-white text-emerald-700" : "border-stone-300 text-transparent"}`}
              >
                <Check size={10} strokeWidth={3} aria-hidden="true" />
              </span>
            </div>
          )
        })}
      </div>
      {previewTheme && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 p-3 backdrop-blur-sm sm:p-6"
          role="presentation"
          onClick={() => setPreviewTheme(null)}
        >
          <div
            className="relative h-[min(90vh,760px)] w-full max-w-7xl overflow-hidden rounded-2xl shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label={`Previsualización del tema ${previewTheme}`}
            onClick={(event) => event.stopPropagation()}
          >
            <PublicDisplay
              theme={previewTheme}
              state={previewState}
              answers={previewAnswers}
              blueScore={0}
              redScore={83}
              faceoffFirstTeam={null}
              strikeTeamId="blue"
              roundMultiplier={1}
              roundWinner="blue"
              roundWinnerName="Equipo azul"
              roundPointsWon={previewRoundPoints}
              multipliedRoundPoints={previewRoundPoints}
              participantStatusTitle="Participantes"
              blueFaceoffPlayer="Ana"
              redFaceoffPlayer="Sofía"
              showLeaveButton={false}
              preview
            />
            <button
              type="button"
              aria-label="Cerrar previsualización"
              className="absolute right-3 top-3 z-10 rounded-lg bg-black/30 p-2 text-white/80 transition hover:bg-black/50 hover:text-white"
              onClick={() => setPreviewTheme(null)}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
