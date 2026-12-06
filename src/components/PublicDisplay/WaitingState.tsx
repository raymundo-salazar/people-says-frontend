import { AnimatedNumber } from "../atoms"

type WaitingStateProps = {
  roundNumber: number
  blueTeamName: string
  redTeamName: string
  blueScore: number
  redScore: number
}

export function WaitingState({
  roundNumber,
  blueTeamName,
  redTeamName,
  blueScore,
  redScore,
}: WaitingStateProps) {
  return (
    <section
      className="flex min-h-[70svh] w-full flex-col items-center justify-center gap-5 py-4 text-center sm:py-6"
      aria-label="Esperando el inicio de la ronda"
    >
      <p className="public-display-round-label public-display-waiting-round-label rounded-full px-6 py-2 text-sm font-black uppercase tracking-[.18em] sm:text-base">
        Ronda {String(roundNumber).padStart(2, "0")}
      </p>
      <div className="grid w-full max-w-4xl gap-5 md:grid-cols-2">
        <div className="public-display-team-score public-display-team-score-blue rounded-3xl bg-gradient-to-br from-blue-900/70 via-blue-700/50 to-blue-400/30 px-6 py-8 text-center shadow-[0_10px_34px_var(--theme-shadow-black-38)] backdrop-blur-sm">
          <p className="text-lg font-black uppercase tracking-wide text-blue-100 sm:text-2xl">
            {blueTeamName}
          </p>
          <strong className="mt-3 block font-mono text-7xl font-black leading-none tabular-nums text-white sm:text-9xl">
            <AnimatedNumber value={blueScore} padStart={2} />
          </strong>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[.24em] text-white/60 sm:text-sm">
            Puntos
          </p>
        </div>
        <div className="public-display-team-score public-display-team-score-red rounded-3xl bg-gradient-to-bl from-red-900/70 via-red-700/50 to-red-400/30 px-6 py-8 text-center shadow-[0_10px_34px_var(--theme-shadow-black-38)] backdrop-blur-sm">
          <p className="text-lg font-black uppercase tracking-wide text-red-100 sm:text-2xl">
            {redTeamName}
          </p>
          <strong className="mt-3 block font-mono text-7xl font-black leading-none tabular-nums text-white sm:text-9xl">
            <AnimatedNumber value={redScore} padStart={2} />
          </strong>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[.24em] text-white/60 sm:text-sm">
            Puntos
          </p>
        </div>
      </div>
      <p className="mt-5 text-lg font-black uppercase tracking-[.16em] text-white/85 sm:text-2xl">
        ¡Ya casi empezamos!
      </p>
      <div className="flex items-center gap-3" aria-label="Esperando respuesta">
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className="public-display-waiting-dot size-3 rounded-full bg-white/80"
          />
        ))}
      </div>
    </section>
  )
}
