import type { CSSProperties, ReactNode } from "react"
import { LogOut, SquareDashed, SquareX, X } from "lucide-react"
import { AnimatedNumber, Button, Skeleton } from "../atoms"
import type { SetupTheme } from "../theme"
import { cx } from "../../lib/cx"
import { WaitingState } from "./WaitingState"

type TeamId = "blue" | "red"
type Answer = { text: string; points: number }

export type PublicDisplayState = {
  phase: string
  roundIndex: number
  questionPrompt?: string
  revealed: number[]
  strikes: { blue: number; red: number }
  strikeLimit?: 3 | 5
  displayStrikes?: { blue: number; red: number }
  teams: [{ name: string; players: string[] }, { name: string; players: string[] }]
  participantScores?: {
    blue: Array<{ name: string; points: number }>
    red: Array<{ name: string; points: number }>
  }
}

export type PublicDisplayProps = {
  theme: SetupTheme
  state: PublicDisplayState
  answers: Answer[]
  blueScore: number
  redScore: number
  faceoffFirstTeam: TeamId | null
  strikeTeamId: TeamId
  roundMultiplier: number
  roundWinner: TeamId | null
  roundWinnerName: string
  multipliedRoundPoints: number
  participantStatusTitle: string
  blueFaceoffPlayer: string
  redFaceoffPlayer: string
  pauseControl?: ReactNode
  stealBanner?: ReactNode
  specialRoundBanner?: ReactNode
  finalWinnerBanner?: ReactNode
  roundResultBanner?: ReactNode
  publicStrikeVisible?: boolean
  strikeOverlayCount?: number
  publicAnswerFlipIndex?: number | null
  showLeaveButton?: boolean
  showLeaveDialog?: boolean
  onRequestLeave?: () => void
  onCloseLeaveDialog?: () => void
  onLeave?: () => void
  preview?: boolean
}

export function PublicDisplay({
  theme,
  state,
  answers,
  blueScore,
  redScore,
  faceoffFirstTeam,
  strikeTeamId,
  roundMultiplier,
  roundWinner,
  roundWinnerName,
  multipliedRoundPoints,
  participantStatusTitle,
  blueFaceoffPlayer,
  redFaceoffPlayer,
  pauseControl,
  stealBanner,
  specialRoundBanner,
  finalWinnerBanner,
  roundResultBanner,
  publicStrikeVisible = false,
  strikeOverlayCount = 1,
  publicAnswerFlipIndex = null,
  showLeaveButton = true,
  showLeaveDialog = false,
  onRequestLeave,
  onCloseLeaveDialog,
  onLeave,
  preview = false,
}: PublicDisplayProps) {
  const answerColumnRows = answers.length >= 7 ? 5 : Math.max(1, Math.ceil(answers.length / 2))
  const participantScores = state.participantScores ?? {
    blue: state.teams[0].players.map((name) => ({ name, points: 0 })),
    red: state.teams[1].players.map((name) => ({ name, points: 0 })),
  }

  return (
    <div
      className={cx(
        "public-display public-display-background relative flex items-center justify-center overflow-hidden px-5 py-10 text-white",
        preview && "public-display-preview",
        preview ? "h-full min-h-full overflow-hidden" : "min-h-screen"
      )}
      data-theme={theme}
    >
      {stealBanner}
      {specialRoundBanner}
      {finalWinnerBanner}
      {roundResultBanner}
      {showLeaveButton && (
        <Button
          ghost
          ariaLabel="Salir de la partida"
          className="fixed right-3 top-3 z-20 p-2 text-white/40 hover:bg-white/10 hover:text-white"
          onClick={onRequestLeave}
        >
          <LogOut size={16} aria-hidden="true" />
        </Button>
      )}
      {publicStrikeVisible && (
        <div className="public-strike-overlay pointer-events-auto fixed inset-0 z-50 grid place-items-center bg-black/50 backdrop-blur-md">
          <div
            className="public-strike-animation flex items-center justify-center gap-3 text-red-600"
            aria-label="Strike registrado"
          >
            {Array.from({ length: strikeOverlayCount }, (_, index) => (
              <SquareX key={index} size={140} strokeWidth={1.5} />
            ))}
          </div>
        </div>
      )}
      {theme === "classic" && (
        <>
          <div className="display-floating-accent display-floating-accent-right pointer-events-none absolute -right-40 -top-48 size-[480px] rounded-full border-[65px] border-white/5" />
          <div className="display-floating-accent display-floating-accent-left pointer-events-none absolute -bottom-36 -left-28 size-[360px] rounded-full border-[50px] border-white/5" />
        </>
      )}
      {theme === "christmas" && (
        <>
          <div className="public-display-decoration public-display-snowfall" aria-hidden="true">
            {Array.from({ length: 36 }, (_, index) => (
              <span
                key={index}
                className="public-display-snow-dot"
                style={
                  {
                    left: `${(index * 43) % 100}%`,
                    animationDelay: `${-((index * 1.7) % 32)}s`,
                    animationDuration: `${24 + (index % 6) * 2}s`,
                    width: `${0.25 + (index % 4) * 0.08}rem`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
          <div
            className="public-display-decoration public-display-snowfall public-display-snowfall-front"
            aria-hidden="true"
          >
            {Array.from({ length: 4 }, (_, index) => (
              <span
                key={index}
                className="public-display-snow-dot"
                style={
                  {
                    left: `${18 + index * 23}%`,
                    animationDelay: `${-(index * 5.5)}s`,
                    animationDuration: `${25 + index * 2}s`,
                    width: `${0.3 + (index % 3) * 0.08}rem`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
          <div className="public-display-christmas-tree" aria-hidden="true">
            <img src="/theme-assets/christmas-tree.png" alt="" />
            <span className="public-display-christmas-star-glow" />
            <div className="public-display-christmas-lights">
              {[
                [42, 24],
                [57, 31],
                [35, 39],
                [67, 44],
                [28, 51],
                [49, 56],
                [73, 61],
                [23, 67],
                [42, 73],
                [61, 78],
                [78, 84],
                [35, 89],
              ].map(([left, top], index) => (
                <span
                  key={index}
                  className="public-display-christmas-light"
                  style={{
                    left: `${left}%`,
                    top: `${top}%`,
                    animationDelay: `${-(index * 0.28)}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </>
      )}
      {theme === "valentines" && (
        <div className="public-display-decoration public-display-heartfall" aria-hidden="true">
          {Array.from({ length: 16 }, (_, index) => (
            <span
              key={index}
              className="public-display-heart"
              style={
                {
                  left: `${(index * 61) % 100}%`,
                  animationDelay: `${-((index * 4.1) % 96)}s`,
                  animationDuration: `${80 + (index % 9) * 3}s`,
                  "--heart-drift": `${((index % 5) - 2) * 26}px`,
                  "--heart-scale": `${0.65 + (index % 4) * 0.15}`,
                } as CSSProperties
              }
            >
              ♥
            </span>
          ))}
        </div>
      )}
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="flex justify-end">{pauseControl}</div>
        {["lobby", "waiting"].includes(state.phase) ? (
          <WaitingState
            roundNumber={state.roundIndex + 1}
            blueTeamName={state.teams[0].name}
            redTeamName={state.teams[1].name}
            blueScore={blueScore}
            redScore={redScore}
          />
        ) : (
          <>
            {state.phase === "final" && (
              <section className="mx-auto w-full max-w-7xl px-4 py-6 text-center sm:px-8 sm:py-8">
                <div className="mb-8 flex justify-center">
                  <div className="public-display-round-score relative flex min-h-24 min-w-48 flex-col items-center justify-center gap-3 rounded-2xl px-8 py-6 text-center shadow-lg sm:min-w-64">
                    <strong
                      className={cx(
                        "block text-2xl font-black uppercase leading-none tracking-tight sm:text-4xl",
                        roundWinner === "blue" ? "text-blue-100" : "text-red-100"
                      )}
                    >
                      {roundWinnerName}
                    </strong>
                    <p className="public-display-round-label public-display-team-turn-label public-display-final-winner-label whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-[.14em] sm:text-[10px]">
                      EQUIPO GANADOR
                    </p>
                  </div>
                </div>
                <div className="mt-8 grid gap-6 text-left md:grid-cols-2">
                  <div>
                    <div
                      className={cx(
                        "public-display-team-score public-display-team-score-blue flex w-fit max-w-full flex-col justify-self-center rounded-2xl bg-gradient-to-br from-blue-900/60 via-blue-700/40 to-blue-400/20 px-4 py-6 text-center shadow-[0_10px_34px_var(--theme-shadow-black-38)] backdrop-blur-sm sm:px-6 sm:py-8",
                        roundWinner === "blue" &&
                          "z-10 scale-[1.03] bg-blue-600 shadow-[0_0_42px_var(--team-shadow-blue-75)]",
                        roundWinner === "red" && "scale-95 opacity-40"
                      )}
                    >
                      <p className="text-sm font-black uppercase tracking-wide text-blue-100">
                        {state.teams[0].name}
                      </p>
                      <strong className="mt-2 block font-mono text-5xl font-black leading-none tabular-nums text-white sm:text-7xl">
                        <AnimatedNumber value={blueScore} padStart={2} />
                      </strong>
                      <p className="mt-2 text-[10px] font-semibold uppercase tracking-widest text-white/50">
                        Puntos
                      </p>
                      {roundWinner === "blue" && (
                        <span className="public-display-round-label public-display-team-turn-label whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-[.14em]">
                          EQUIPO GANADOR
                        </span>
                      )}
                    </div>
                    <ParticipantScoreTable
                      accent="blue"
                      participants={participantScores.blue}
                      teamName={state.teams[0].name}
                    />
                  </div>
                  <div>
                    <div
                      className={cx(
                        "public-display-team-score public-display-team-score-red flex w-fit max-w-full flex-col justify-self-center rounded-2xl bg-gradient-to-br from-red-900/60 via-red-700/40 to-red-400/20 px-4 py-6 text-center shadow-[0_10px_34px_var(--theme-shadow-black-38)] backdrop-blur-sm sm:px-6 sm:py-8",
                        roundWinner === "red" &&
                          "z-10 scale-[1.03] bg-red-600 shadow-[0_0_42px_var(--team-shadow-red-75)]",
                        roundWinner === "blue" && "scale-95 opacity-40"
                      )}
                    >
                      <p className="text-sm font-black uppercase tracking-wide text-red-100">
                        {state.teams[1].name}
                      </p>
                      <strong className="mt-2 block font-mono text-5xl font-black leading-none tabular-nums text-white sm:text-7xl">
                        <AnimatedNumber value={redScore} padStart={2} />
                      </strong>
                      <p className="mt-2 text-[10px] font-semibold uppercase tracking-widest text-white/50">
                        Puntos
                      </p>
                      {roundWinner === "red" && (
                        <span className="public-display-round-label public-display-team-turn-label whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-[.14em]">
                          EQUIPO GANADOR
                        </span>
                      )}
                    </div>
                    <ParticipantScoreTable
                      accent="red"
                      participants={participantScores.red}
                      teamName={state.teams[1].name}
                    />
                  </div>
                </div>
              </section>
            )}
            {state.phase !== "final" && (
              <div className="grid w-full items-center gap-4 lg:grid-cols-[1fr_5fr_1fr]">
                <div
                  className={cx(
                    "public-display-team-score public-display-team-score-blue mb-4 rounded-2xl bg-gradient-to-br from-blue-900/60 via-blue-700/40 to-blue-400/20 px-4 py-6 text-center shadow-[0_10px_34px_var(--theme-shadow-black-38)] backdrop-blur-sm transition duration-300",
                    faceoffFirstTeam === "blue"
                      ? "z-10 scale-[1.2] -translate-x-4 bg-blue-600 shadow-[0_0_42px_var(--team-shadow-blue-75)]"
                      : faceoffFirstTeam === "red"
                        ? "scale-90 translate-x-2 opacity-30"
                        : ""
                  )}
                >
                  <p className="text-sm font-black uppercase tracking-wide text-blue-100">
                    {state.teams[0].name}
                  </p>
                  <strong className="block font-mono text-3xl font-black leading-none tabular-nums text-white sm:text-5xl lg:text-6xl">
                    <AnimatedNumber value={blueScore} padStart={2} />
                  </strong>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-white/50">
                    Puntos
                  </p>
                  {faceoffFirstTeam === "blue" && (
                    <span className="public-display-round-label public-display-team-turn-label whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-[.14em]">
                      EN TURNO
                    </span>
                  )}
                </div>
                <div>
                  <div className="mb-4 flex justify-center">
                    <div className="public-display-round-score relative flex min-h-24 min-w-32 items-center justify-center rounded-2xl px-5 py-2 text-center shadow-lg sm:min-w-36">
                      <strong className="block font-mono text-4xl font-black leading-none tabular-nums tracking-tight text-white sm:text-5xl lg:text-6xl">
                        <AnimatedNumber value={multipliedRoundPoints} padStart={2} />
                      </strong>
                      <p className="public-display-round-label whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-[.14em] sm:text-[10px]">
                        Ronda {String(state.roundIndex + 1).padStart(2, "0")}
                        {roundMultiplier > 1 && ` · x${roundMultiplier}`}
                      </p>
                    </div>
                  </div>
                  <div className="public-display-question-panel mb-4 flex min-h-28 items-center justify-center rounded-2xl px-8 py-4 text-center shadow-xl shadow-black/25 sm:min-h-32 sm:px-20">
                    <p className="text-2xl font-black sm:text-3xl">{state.questionPrompt}</p>
                  </div>
                  <div className="mb-4 rounded-2xl border border-white/20 bg-black/20 px-4 py-4 text-center shadow-lg">
                    <div
                      className="grid gap-2 sm:grid-flow-col sm:grid-cols-2"
                      style={{ gridTemplateRows: `repeat(${answerColumnRows}, minmax(0, 1fr))` }}
                    >
                      {answers.length === 0 &&
                        [0, 1, 2, 3, 4].map((index) => (
                          <Skeleton key={`answer-skeleton-${index}`} className="h-16 bg-white/10" />
                        ))}
                      {answers.map((answer, index) => {
                        const visible = state.revealed.includes(index)
                        return (
                          <div
                            key={`${answer.text}-${index}`}
                            className="min-h-[60px] [perspective:900px] sm:min-h-[72px]"
                          >
                            <div
                              className={cx(
                                "relative size-full min-h-[60px] [transform-style:preserve-3d] sm:min-h-[72px]",
                                visible && "[transform:rotateX(180deg)]",
                                publicAnswerFlipIndex === index && "public-answer-flip"
                              )}
                            >
                              <div className="absolute inset-0 flex items-stretch overflow-hidden rounded-xl border-2 border-white/20 bg-black/20 shadow-md [backface-visibility:hidden]">
                                <div className="grid w-full place-items-center font-mono text-sm font-black tabular-nums text-amber-200 sm:text-4xl">
                                  {String(index + 1).padStart(2, "0")}
                                </div>
                              </div>
                              <div className="absolute inset-0 flex items-stretch overflow-hidden rounded-xl border-2 border-amber-200/60 bg-white/10 shadow-md [backface-visibility:hidden] [transform:rotateX(180deg)]">
                                <div className="grid w-11 shrink-0 place-items-center border-r border-white/15 bg-black/20 font-mono text-base font-black tabular-nums text-amber-200 sm:w-14 sm:text-xl">
                                  {String(index + 1).padStart(2, "0")}
                                </div>
                                <div className="flex min-w-0 flex-1 items-center px-3 sm:px-5">
                                  <span className="truncate text-base font-black text-white sm:text-xl">
                                    {answer.text}
                                  </span>
                                </div>
                                <div className="grid w-14 shrink-0 place-items-center border-l border-white/15 bg-amber-300 font-mono text-lg font-black tabular-nums text-emerald-950 sm:w-20 sm:text-2xl">
                                  <AnimatedNumber value={answer.points} padStart={2} />
                                </div>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-[auto_auto] items-center justify-center gap-3">
                    <div className="w-fit rounded-2xl border border-white/20 bg-black/20 px-3 py-3 text-center shadow-lg transition duration-300">
                      <p className="mb-2 text-[10px] font-black uppercase tracking-[.24em] text-amber-100/80">
                        {participantStatusTitle}
                      </p>
                      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                        <div
                          className={cx(
                            "rounded-lg bg-white/85 px-2 py-1.5 text-center shadow-sm transition duration-300",
                            faceoffFirstTeam === "blue"
                              ? "z-10 scale-110 translate-x-[66.666%] bg-gradient-to-br from-blue-700 to-blue-500 text-white"
                              : faceoffFirstTeam === "red"
                                ? "scale-75 opacity-0"
                                : ""
                          )}
                        >
                          <p
                            className={cx(
                              "text-[9px] font-bold uppercase leading-none tracking-wider",
                              faceoffFirstTeam === "blue" ? "text-white/70" : "text-blue-700"
                            )}
                          >
                            {state.teams[0].name}
                          </p>
                          <p
                            className={cx(
                              "truncate text-sm font-black leading-none",
                              faceoffFirstTeam === "blue" ? "text-white" : "text-blue-950"
                            )}
                          >
                            {blueFaceoffPlayer}
                          </p>
                        </div>
                        <span
                          className={cx(
                            "text-xs font-black text-amber-200 transition duration-300",
                            faceoffFirstTeam && "opacity-0"
                          )}
                        >
                          VS
                        </span>
                        <div
                          className={cx(
                            "rounded-lg bg-white/85 px-2 py-1.5 text-center shadow-sm transition duration-300",
                            faceoffFirstTeam === "red"
                              ? "z-10 scale-110 -translate-x-[66.666%] bg-gradient-to-bl from-red-700 to-red-500 text-white"
                              : faceoffFirstTeam === "blue"
                                ? "scale-75 opacity-0"
                                : ""
                          )}
                        >
                          <p
                            className={cx(
                              "text-[9px] font-bold uppercase leading-none tracking-wider",
                              faceoffFirstTeam === "red" ? "text-white/70" : "text-red-700"
                            )}
                          >
                            {state.teams[1].name}
                          </p>
                          <p
                            className={cx(
                              "truncate text-sm font-black leading-none",
                              faceoffFirstTeam === "red" ? "text-white" : "text-red-950"
                            )}
                          >
                            {redFaceoffPlayer}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div
                      className="flex w-fit justify-center gap-3"
                      aria-label="Errores de la ronda"
                    >
                      {Array.from({ length: state.strikeLimit ?? 3 }, (_, index) => index).map(
                        (index) => {
                          const active =
                            index <
                            (state.displayStrikes?.[faceoffFirstTeam ?? strikeTeamId] ??
                              state.strikes[faceoffFirstTeam ?? strikeTeamId])
                          return active ? (
                            <SquareX
                              key={index}
                              size={64}
                              strokeWidth={1.8}
                              className="text-red-600"
                            />
                          ) : (
                            <span key={index} className="relative block size-16 text-white/25">
                              <SquareDashed size={64} strokeWidth={1.8} />
                              <X className="absolute inset-0 m-auto" size={28} strokeWidth={2} />
                            </span>
                          )
                        }
                      )}
                    </div>
                  </div>
                </div>
                <div
                  className={cx(
                    "public-display-team-score public-display-team-score-red mb-4 rounded-2xl bg-gradient-to-bl from-red-900/60 via-red-700/40 to-red-400/20 px-4 py-6 text-center shadow-[0_10px_34px_var(--theme-shadow-black-38)] backdrop-blur-sm transition duration-300",
                    faceoffFirstTeam === "red"
                      ? "z-10 scale-115 translate-x-4 bg-red-600 shadow-[0_0_42px_var(--team-shadow-red-75)]"
                      : faceoffFirstTeam === "blue"
                        ? "scale-90 -translate-x-2 opacity-30"
                        : ""
                  )}
                >
                  <p className="text-sm font-black uppercase tracking-wide text-red-100">
                    {state.teams[1].name}
                  </p>
                  <strong className="block font-mono text-3xl font-black leading-none tabular-nums text-white sm:text-5xl lg:text-6xl">
                    <AnimatedNumber value={redScore} padStart={2} />
                  </strong>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-white/50">
                    Puntos
                  </p>
                  {faceoffFirstTeam === "red" && (
                    <span className="public-display-round-label public-display-team-turn-label whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-[.14em]">
                      EN TURNO
                    </span>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
      {showLeaveDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 px-5 backdrop-blur-md">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="leave-display-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 text-left text-stone-900 shadow-xl"
          >
            <h2 id="leave-display-title" className="text-xl font-semibold">
              ¿Salir de esta partida?
            </h2>
            <p className="mt-3 text-sm leading-6 text-stone-500">
              Se desconectará esta pantalla y se borrará la configuración guardada de esta sala.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button ghost onClick={onCloseLeaveDialog}>
                Cancelar
              </Button>
              <Button
                secondary
                className="border-red-200 text-red-700 hover:bg-red-50"
                onClick={onLeave}
              >
                Salir y borrar configuración
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ParticipantScoreTable({
  accent,
  participants,
  teamName,
}: {
  accent: TeamId
  participants: Array<{ name: string; points: number }>
  teamName: string
}) {
  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-white/20 bg-white/5 text-left">
      <table className="w-full border-collapse">
        <caption
          className={cx(
            "px-4 py-3 text-left text-xs font-black uppercase tracking-[.16em]",
            accent === "blue" ? "text-blue-100" : "text-red-100"
          )}
        >
          {teamName} · Participantes
        </caption>
        <thead className="border-t border-white/15 text-[10px] uppercase tracking-widest text-white/50">
          <tr>
            <th className="px-4 py-2 text-left font-bold">Participante</th>
            <th className="px-4 py-2 text-right font-bold">Puntos</th>
          </tr>
        </thead>
        <tbody>
          {participants.map((participant, index) => (
            <tr key={`${participant.name}-${index}`} className="border-t border-white/10 text-sm">
              <td className="truncate px-4 py-2 font-semibold text-white/85">{participant.name}</td>
              <td className="px-4 py-2 text-right font-mono font-black tabular-nums text-white">
                <AnimatedNumber value={participant.points} padStart={2} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
