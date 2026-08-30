"use client";
import {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
    startTransition,
    type CSSProperties,
} from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// User request: Create a new self-contained code component named "FilmRunner" — a chrome-dino-style endless runner with filmmaker/cinema aesthetics, tap/space jump controls, focus-safe input behavior, SSR-safe runtime, and tunable property controls for panel integration.

interface Obstacle {
    id: number
    x: number
    width: number
    height: number
    type: "reel" | "clapper" | "stand" | "popcorn" | "tripod"
}

interface Coin {
    id: number
    x: number
    y: number
    size: number
    spinDelay: number
}

interface CollectBurst {
    id: number
    x: number
    y: number
    size: number
}

interface DustPuff {
    id: number
    x: number
    createdAt: number
}

type DifficultyLevel = "Easy" | "Medium" | "Hard"

interface MyComponentProps {
    boardWidth: number
    boardHeight: number
    speed: number
    characterColor: string
    obstacleColor: string
    accentColor: string
    groundColor: string
    boardBackground: string
    borderColor: string
    borderTop: boolean
    borderRight: boolean
    borderBottom: boolean
    borderLeft: boolean
    cornerRadius: number
    showScore: boolean
    showScanlines: boolean
    showGroundLine: boolean
    groundOpacity: number
    groundFade: number
    fontFamily: string
    coinsEnabled: boolean
    coinColor: string
    coinSize: number
    jumpHoldMs: number
    jumpSustainGravity: number
    jumpCutStrength: number
    difficulty: DifficultyLevel
}

function formatScore(value: number): string {
    return String(Math.max(0, Math.floor(value))).padStart(4, "0")
}

const OBSTACLE_SIZES: Record<
    Obstacle["type"],
    { width: number; minHeight: number; maxHeight: number }
> = {
    reel: { width: 16, minHeight: 14, maxHeight: 18 },
    clapper: { width: 16, minHeight: 12, maxHeight: 14 },
    stand: { width: 12, minHeight: 20, maxHeight: 26 },
    popcorn: { width: 14, minHeight: 14, maxHeight: 17 },
    tripod: { width: 16, minHeight: 17, maxHeight: 22 },
}

function randomObstacle(id: number, startX: number, maxHeight: number): Obstacle {
    const types: Obstacle["type"][] = ["reel", "clapper", "stand", "popcorn", "tripod"]
    const type = types[Math.floor(Math.random() * types.length)]
    const sizes = OBSTACLE_SIZES[type]
    const height = Math.round(
        Math.max(
            12,
            Math.min(maxHeight, sizes.minHeight + Math.random() * (sizes.maxHeight - sizes.minHeight))
        )
    )
    const width = type === "reel" ? height : sizes.width
    return { id, x: startX, width, height, type }
}

function previewLineup(runnerX: number, boardWidth: number): Obstacle[] {
    const types: Obstacle["type"][] = ["reel", "clapper", "stand", "popcorn", "tripod"]
    const start = runnerX + 40
    const end = boardWidth - 40
    const step = types.length > 1 ? (end - start) / (types.length - 1) : 0
    return types.map((type, i) => {
        const sizes = OBSTACLE_SIZES[type]
        const height = Math.round((sizes.minHeight + sizes.maxHeight) / 2)
        return {
            id: -(i + 1),
            x: start + i * step,
            width: type === "reel" ? height : sizes.width,
            height,
            type,
        }
    })
}

/**
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export default function FilmRunner(props: MyComponentProps) {
    const {
        boardWidth,
        boardHeight,
        speed,
        characterColor,
        obstacleColor,
        accentColor,
        groundColor,
        boardBackground,
        borderColor,
        borderTop,
        borderRight,
        borderBottom,
        borderLeft,
        cornerRadius,
        showScore,
        showScanlines,
        showGroundLine,
        groundOpacity,
        groundFade,
        fontFamily,
        coinsEnabled,
        coinColor,
        coinSize,
        jumpHoldMs,
        jumpSustainGravity,
        jumpCutStrength,
        difficulty,
    } = props

    // Compact mode: on small viewports the floating-menu panel is too narrow for the
    // full-size board, so the game clamps itself and lifts clear of the Book pill.
    const [viewportWidth, setViewportWidth] = useState<number | null>(null)
    useEffect(() => {
        if (typeof window === "undefined") return
        const update = () => setViewportWidth(window.innerWidth)
        update()
        window.addEventListener("resize", update)
        return () => window.removeEventListener("resize", update)
    }, [])
    const isCompact =
        RenderTarget.current() !== RenderTarget.canvas &&
        (viewportWidth ?? Infinity) <= 480

    const safeWidth = isCompact
        ? Math.max(150, Math.min(160, Math.floor(boardWidth)))
        : Math.max(180, Math.floor(boardWidth))
    const safeHeight = isCompact
        ? Math.max(90, Math.min(96, Math.floor(boardHeight)))
        : Math.max(90, Math.floor(boardHeight))
    const groundY = safeHeight - 16
    const baseJumpVelocity = 350
    const runnerX = 24
    const runnerW = 18
    const runnerH = 20
    const safeCoinSize = Math.max(16, Math.min(72, Math.floor(coinSize)))

    const [isStarted, setIsStarted] = useState(false)
    const [isPlaying, setIsPlaying] = useState(false)
    const [isGameOver, setIsGameOver] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
    const [isHovered, setIsHovered] = useState(false)
    const [score, setScore] = useState(0)
    const [best, setBest] = useState(0)
    const [runnerY, setRunnerY] = useState(0)
    const [obstacles, setObstacles] = useState<Obstacle[]>([])
    const [coins, setCoins] = useState<Coin[]>([])
    const [collectBursts, setCollectBursts] = useState<CollectBurst[]>([])
    const [puffs, setPuffs] = useState<DustPuff[]>([])
    const [parallaxOffset, setParallaxOffset] = useState(0)
    const [runCycle, setRunCycle] = useState(0)
    const [groundOffset, setGroundOffset] = useState(0)

    const boardRef = useRef<HTMLDivElement | null>(null)
    const obstacleIdRef = useRef(1)
    const runnerYRef = useRef(0)
    const runnerVRef = useRef(0)
    const scoreRef = useRef(0)
    const obstaclesRef = useRef<Obstacle[]>([])
    const coinsRef = useRef<Coin[]>([])
    const collectBurstsRef = useRef<(CollectBurst & { createdAt: number })[]>([])
    const groundOffsetRef = useRef(0)
    const spawnTimerRef = useRef(0)
    const nextSpawnRef = useRef(850)
    const coinSpawnTimerRef = useRef(0)
    const nextCoinSpawnRef = useRef(900)
    const coinIdRef = useRef(1)
    const burstIdRef = useRef(1)
    const legTimerRef = useRef(0)
    const jumpHeldRef = useRef(false)
    const jumpHoldElapsedRef = useRef(0)
    const jumpBufferRef = useRef(0)
    const bestRef = useRef(0)
    const gameOverAtRef = useRef(0)
    const wasAirborneRef = useRef(false)
    const puffIdRef = useRef(1)
    const puffsRef = useRef<DustPuff[]>([])
    const parallaxRef = useRef(0)
    const runCycleRef = useRef(0)

    const difficultyConfig = useMemo(() => {
        const activeDifficulty: DifficultyLevel = difficulty || "Easy"
        if (activeDifficulty === "Easy") {
            return {
                speedMultiplier: 0.72,
                rampMultiplier: 0.45,
                obstacleSpacingMultiplier: 1.45,
                jumpVelocityMultiplier: 1.08,
            }
        }
        if (activeDifficulty === "Medium") {
            return {
                speedMultiplier: 0.88,
                rampMultiplier: 0.7,
                obstacleSpacingMultiplier: 1.2,
                jumpVelocityMultiplier: 1.03,
            }
        }
        return {
            speedMultiplier: 1,
            rampMultiplier: 1,
            obstacleSpacingMultiplier: 1,
            jumpVelocityMultiplier: 1,
        }
    }, [difficulty])

    const jumpVelocity = baseJumpVelocity * difficultyConfig.jumpVelocityMultiplier

    const resetGame = useCallback(
        (playImmediately: boolean) => {
            obstacleIdRef.current = 1
            runnerYRef.current = 0
            runnerVRef.current = 0
            scoreRef.current = 0
            obstaclesRef.current = []
            coinsRef.current = []
            collectBurstsRef.current = []
            groundOffsetRef.current = 0
            spawnTimerRef.current = 0
            nextSpawnRef.current = 800 * difficultyConfig.obstacleSpacingMultiplier
            coinSpawnTimerRef.current = 0
            nextCoinSpawnRef.current = 900
            legTimerRef.current = 0
            jumpHeldRef.current = false
            jumpHoldElapsedRef.current = 0
            jumpBufferRef.current = 0
            wasAirborneRef.current = false
            puffsRef.current = []
            parallaxRef.current = 0
            runCycleRef.current = 0

            startTransition(() => {
                setRunnerY(0)
                setObstacles([])
                setCoins([])
                setCollectBursts([])
                setPuffs([])
                setParallaxOffset(0)
                setScore(0)
                setRunCycle(0)
                setGroundOffset(0)
                setIsGameOver(false)
                setIsStarted(playImmediately)
                setIsPlaying(playImmediately)
            })
        },
        [difficultyConfig.obstacleSpacingMultiplier]
    )

    const triggerJump = useCallback(() => {
        if (!isPlaying || isGameOver) return
        if (runnerYRef.current > 0.5 || runnerVRef.current > 0) {
            jumpBufferRef.current = 130
            return
        }
        jumpHoldElapsedRef.current = 0
        runnerVRef.current = jumpVelocity
    }, [isGameOver, isPlaying, jumpVelocity])

    const releaseJumpHold = useCallback(() => {
        if (isPlaying && !isGameOver && runnerVRef.current > 0) {
            const cutFactor = Math.max(0, Math.min(1, jumpCutStrength))
            const cutVelocity = jumpVelocity * cutFactor
            runnerVRef.current = Math.min(runnerVRef.current, cutVelocity)
        }
        jumpHeldRef.current = false
    }, [isGameOver, isPlaying, jumpCutStrength, jumpVelocity])

    const handleBoardAction = useCallback(() => {
        if (isGameOver) {
            if (Date.now() - gameOverAtRef.current < 350) return
            resetGame(true)
            boardRef.current?.focus()
            return
        }

        if (!isStarted) {
            resetGame(true)
            boardRef.current?.focus()
            return
        }

        triggerJump()
    }, [isGameOver, isStarted, resetGame, triggerJump])

    useEffect(() => {
        resetGame(false)
    }, [safeHeight, safeWidth, resetGame])

    useEffect(() => {
        if (typeof window === "undefined") return
        try {
            const stored = Number(window.localStorage.getItem("filmRunnerBest"))
            if (Number.isFinite(stored) && stored > 0) {
                bestRef.current = Math.floor(stored)
                setBest(bestRef.current)
            }
        } catch {
            // localStorage unavailable (private browsing) — session best only
        }
    }, [])

    useEffect(() => {
        if (typeof window === "undefined") return
        if (!isPlaying || isGameOver) return

        const gravity = 900
        const baseSpeed = Math.max(80, speed) * difficultyConfig.speedMultiplier

        const stepGame = (stepMs: number): boolean => {
            const dt = stepMs / 1000
            const dynamicSpeed = baseSpeed + scoreRef.current * 0.9 * difficultyConfig.rampMultiplier
            const maxHoldSeconds = Math.max(0, jumpHoldMs) / 1000
            const sustainScale = Math.max(0.15, Math.min(1, jumpSustainGravity))
            const canSustainJump =
                jumpHeldRef.current &&
                jumpHoldElapsedRef.current < maxHoldSeconds &&
                runnerVRef.current > 0
            const activeGravity = canSustainJump ? gravity * sustainScale : gravity

            if (canSustainJump) jumpHoldElapsedRef.current += dt
            runnerVRef.current -= activeGravity * dt
            runnerYRef.current = Math.max(0, runnerYRef.current + runnerVRef.current * dt)
            if (runnerYRef.current <= 0) runnerVRef.current = Math.max(0, runnerVRef.current)

            const grounded = runnerYRef.current <= 0.5 && runnerVRef.current <= 0
            if (grounded && wasAirborneRef.current) {
                puffsRef.current.push({
                    id: puffIdRef.current++,
                    x: runnerX + runnerW / 2,
                    createdAt: Date.now(),
                })
            }
            wasAirborneRef.current = !grounded
            if (jumpBufferRef.current > 0) {
                jumpBufferRef.current -= stepMs
                if (grounded) {
                    jumpBufferRef.current = 0
                    jumpHoldElapsedRef.current = 0
                    runnerVRef.current = jumpVelocity
                }
            }
            puffsRef.current = puffsRef.current.filter((p) => Date.now() - p.createdAt < 450)

            scoreRef.current += dt * (10 + dynamicSpeed * 0.02)

            spawnTimerRef.current += stepMs
            if (spawnTimerRef.current >= nextSpawnRef.current) {
                const spawnX = safeWidth + 10
                const spawnZoneBlocked = coinsRef.current.some(
                    (coin) => coin.x + coin.size > spawnX - 24 && coin.x < spawnX + 40
                )
                if (spawnZoneBlocked) {
                    spawnTimerRef.current = nextSpawnRef.current
                } else {
                    spawnTimerRef.current = 0
                    nextSpawnRef.current =
                        (620 + Math.random() * 720) * difficultyConfig.obstacleSpacingMultiplier
                    const newObstacle = randomObstacle(
                        obstacleIdRef.current++,
                        spawnX,
                        Math.max(18, safeHeight - 56)
                    )
                    obstaclesRef.current = [...obstaclesRef.current, newObstacle]
                }
            }

            obstaclesRef.current = obstaclesRef.current
                .map((obs) => ({ ...obs, x: obs.x - dynamicSpeed * dt }))
                .filter((obs) => obs.x + obs.width > -20)
            coinsRef.current = coinsRef.current
                .map((coin) => ({ ...coin, x: coin.x - dynamicSpeed * dt }))
                .filter((coin) => coin.x + coin.size > -20)
            groundOffsetRef.current = (groundOffsetRef.current + dynamicSpeed * dt) % 24
            parallaxRef.current = (parallaxRef.current + dynamicSpeed * 0.55 * dt) % 24

            if (coinsEnabled) {
                coinSpawnTimerRef.current += stepMs
                if (coinSpawnTimerRef.current >= nextCoinSpawnRef.current) {
                    coinSpawnTimerRef.current = 0
                    nextCoinSpawnRef.current = 1300 + Math.random() * 1000
                    if (coinsRef.current.length <= 3) {
                        const runCount = Math.random() < 0.35 ? 2 + Math.floor(Math.random() * 2) : 1
                        const maxHoldSeconds = Math.max(0, jumpHoldMs) / 1000
                        const sustainScale = Math.max(0.15, Math.min(1, jumpSustainGravity))
                        const sustainGravity = 900 * sustainScale
                        const v0 = jumpVelocity
                        const sustainWindowTime = Math.min(maxHoldSeconds, v0 / sustainGravity)
                        const h1 =
                            v0 * sustainWindowTime -
                            0.5 * sustainGravity * sustainWindowTime * sustainWindowTime
                        const vAfterSustain = Math.max(0, v0 - sustainGravity * sustainWindowTime)
                        const h2 = (vAfterSustain * vAfterSustain) / (2 * 900)
                        const maxJumpHeight = h1 + h2
                        const runnerTopAtGround = groundY - runnerH
                        const groundLaneTop = groundY - safeCoinSize - 2
                        const comfortableReach = Math.min(
                            maxJumpHeight * 0.7,
                            groundY - 30 - safeCoinSize
                        )
                        const jumpLaneTop = Math.min(
                            groundLaneTop,
                            Math.max(26, Math.round(runnerTopAtGround - comfortableReach))
                        )
                        const laneTop = Math.random() < 0.5 ? groundLaneTop : jumpLaneTop
                        const runStart = safeWidth + 14
                        const runEnd = runStart + runCount * (safeCoinSize + 14)
                        const blocked = obstaclesRef.current.some(
                            (obs) => runStart < obs.x + obs.width + 24 && runEnd > obs.x - 24
                        )
                        if (!blocked) {
                            for (let i = 0; i < runCount; i++) {
                                coinsRef.current.push({
                                    id: coinIdRef.current++,
                                    x: runStart + i * (safeCoinSize + 14),
                                    y: laneTop,
                                    size: safeCoinSize,
                                    spinDelay: -Math.random() * 0.9,
                                })
                            }
                        }
                    }
                }
            } else {
                coinsRef.current = []
                collectBurstsRef.current = []
            }

            const runnerRect = {
                x: runnerX + 2,
                y: groundY - runnerH - runnerYRef.current + 2,
                w: runnerW - 4,
                h: runnerH - 2,
            }
            const coinReach = {
                x: runnerX - 2,
                y: groundY - runnerH - runnerYRef.current - 2,
                w: runnerW + 4,
                h: runnerH + 4,
            }

            const hit = obstaclesRef.current.some((obs) => {
                const obsRect = {
                    x: obs.x + 2.5,
                    y: groundY - obs.height + 2.5,
                    w: Math.max(2, obs.width - 5),
                    h: Math.max(2, obs.height - 2.5),
                }
                return (
                    runnerRect.x < obsRect.x + obsRect.w &&
                    runnerRect.x + runnerRect.w > obsRect.x &&
                    runnerRect.y < obsRect.y + obsRect.h &&
                    runnerRect.y + runnerRect.h > obsRect.y
                )
            })

            const remainingCoins: Coin[] = []
            for (const coin of coinsRef.current) {
                const hitCoin =
                    coinReach.x < coin.x + coin.size &&
                    coinReach.x + coinReach.w > coin.x &&
                    coinReach.y < coin.y + coin.size &&
                    coinReach.y + coinReach.h > coin.y

                if (hitCoin) {
                    scoreRef.current += 25
                    collectBurstsRef.current.push({
                        id: burstIdRef.current++,
                        x: coin.x,
                        y: coin.y,
                        size: coin.size,
                        createdAt: Date.now(),
                    })
                } else {
                    remainingCoins.push(coin)
                }
            }
            coinsRef.current = remainingCoins
            collectBurstsRef.current = collectBurstsRef.current.filter(
                (burst) => Date.now() - burst.createdAt < 500
            )

            legTimerRef.current += stepMs
            if (legTimerRef.current >= 120) {
                legTimerRef.current = 0
                runCycleRef.current += 1
            }

            return hit
        }

        const finishRun = () => {
            gameOverAtRef.current = Date.now()
            const finalScore = Math.floor(scoreRef.current)
            const nextBest = Math.max(bestRef.current, finalScore)
            bestRef.current = nextBest
            try {
                window.localStorage.setItem("filmRunnerBest", String(nextBest))
            } catch {
                // private browsing — session best only
            }
            setIsPlaying(false)
            setIsGameOver(true)
            setBest(nextBest)
        }

        const flushFrame = () => {
            setRunnerY(runnerYRef.current)
            setObstacles(obstaclesRef.current)
            setCoins(coinsRef.current)
            setCollectBursts(collectBurstsRef.current)
            setPuffs(puffsRef.current)
            setParallaxOffset(parallaxRef.current)
            setScore(Math.floor(scoreRef.current))
            setGroundOffset(groundOffsetRef.current)
            setRunCycle(runCycleRef.current)
        }

        let rafId = 0
        let last = performance.now()
        const loop = (now: number) => {
            let frameMs = Math.min(100, now - last)
            last = now
            let ended = false
            while (frameMs > 0 && !ended) {
                const stepMs = Math.min(frameMs, 20)
                frameMs -= stepMs
                ended = stepGame(stepMs)
            }
            flushFrame()
            if (ended) {
                finishRun()
                return
            }
            rafId = window.requestAnimationFrame(loop)
        }
        rafId = window.requestAnimationFrame(loop)

        return () => window.cancelAnimationFrame(rafId)
    }, [
        coinSize,
        difficultyConfig.jumpVelocityMultiplier,
        difficultyConfig.obstacleSpacingMultiplier,
        difficultyConfig.rampMultiplier,
        difficultyConfig.speedMultiplier,
        groundY,
        isGameOver,
        isPlaying,
        jumpHoldMs,
        jumpSustainGravity,
        runnerH,
        safeHeight,
        safeWidth,
        safeCoinSize,
        speed,
        jumpVelocity,
    ])

    useEffect(() => {
        if (typeof window === "undefined") return

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.code !== "Space") return
            if (!(isFocused || isHovered)) return
            event.preventDefault()
            if (!jumpHeldRef.current) {
                handleBoardAction()
            }
            jumpHeldRef.current = true
        }

        const onKeyUp = (event: KeyboardEvent) => {
            if (event.code !== "Space") return
            releaseJumpHold()
        }

        window.addEventListener("keydown", onKeyDown, { passive: false })
        window.addEventListener("keyup", onKeyUp)
        return () => {
            window.removeEventListener("keydown", onKeyDown)
            window.removeEventListener("keyup", onKeyUp)
        }
    }, [handleBoardAction, isFocused, isHovered, isPlaying, releaseJumpHold])

    const scoreText = useMemo(() => formatScore(score), [score])
    const bestText = useMemo(() => formatScore(best), [best])
    const isJumping = runnerY > 0.5
    const resolvedFontFamily = useMemo(() => `"${fontFamily}", sans-serif`, [fontFamily])
    const isOnCanvas = RenderTarget.current() === RenderTarget.canvas
    const displayObstacles = isOnCanvas && !isStarted ? previewLineup(runnerX, safeWidth) : obstacles
    const milestoneBlip = isPlaying && !isGameOver && score >= 100 && score % 100 < 8
    return (
        <div
            style={{
                position: "relative",
                width: safeWidth,
                display: "flex",
                flexDirection: "column",
                userSelect: "none",
                WebkitUserSelect: "none",
                gap: 8,
                WebkitTextSizeAdjust: "100%",
                textSizeAdjust: "100%",
            } as CSSProperties}
        >
            <div
                ref={boardRef}
                role="button"
                aria-label="Film runner game board"
                tabIndex={0}
                onFocus={() => startTransition(() => setIsFocused(true))}
                onBlur={() => {
                    releaseJumpHold()
                    startTransition(() => setIsFocused(false))
                }}
                onMouseEnter={() => startTransition(() => setIsHovered(true))}
                onMouseLeave={() => {
                    releaseJumpHold()
                    startTransition(() => setIsHovered(false))
                }}
                onPointerDown={() => {
                    handleBoardAction()
                    if (isPlaying && !isGameOver) {
                        jumpHeldRef.current = true
                    }
                }}
                onPointerUp={releaseJumpHold}
                onPointerCancel={releaseJumpHold}
                onPointerLeave={releaseJumpHold}
                style={{
                    position: "relative",
                    width: safeWidth,
                    height: safeHeight,
                    borderRadius: cornerRadius,
                    borderTop: borderTop ? `1px solid ${borderColor}` : "none",
                    borderRight: borderRight ? `1px solid ${borderColor}` : "none",
                    borderBottom: borderBottom ? `1px solid ${borderColor}` : "none",
                    borderLeft: borderLeft ? `1px solid ${borderColor}` : "none",
                    background: boardBackground,
                    overflow: "hidden",
                    boxSizing: "border-box",
                    cursor: "pointer",
                    touchAction: "manipulation",
                    outline: "none",
                    WebkitTapHighlightColor: "transparent",
                    animation: isGameOver ? "filmRunnerShake 0.28s ease-out" : "none",
                }}
            >
                <style>
                    {`
                        @keyframes filmRunnerCoinSpin {
                            0% { transform: rotateY(0deg); }
                            100% { transform: rotateY(360deg); }
                        }
                        @keyframes filmRunnerCoinBurst {
                            0% { transform: scale(1); opacity: 1; }
                            100% { transform: scale(1.8); opacity: 0; }
                        }
                        @keyframes filmRunnerScorePop {
                            0% { transform: translate(-50%, 0px); opacity: 1; }
                            100% { transform: translate(-50%, -14px); opacity: 0; }
                        }
                        @keyframes filmRunnerShake {
                            0%, 100% { transform: translate(0px, 0px); }
                            20% { transform: translate(-3px, 1px); }
                            40% { transform: translate(3px, -1px); }
                            60% { transform: translate(-2px, -1px); }
                            80% { transform: translate(2px, 1px); }
                        }
                        @keyframes filmRunnerFlash {
                            0% { opacity: 0.5; }
                            100% { opacity: 0; }
                        }
                        @keyframes filmRunnerFadeUp {
                            0% { opacity: 0; transform: translateY(5px); }
                            100% { opacity: 1; transform: translateY(0px); }
                        }
                        @keyframes filmRunnerPuff {
                            0% { transform: translateX(0px) scale(0.6); opacity: 0.6; }
                            100% { transform: translateX(-12px) scale(1.9); opacity: 0; }
                        }
                    `}
                </style>
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        opacity: isGameOver ? 0.1 : 1,
                        transition: "opacity 0.45s ease",
                    }}
                >
                {showScanlines && (
                    <div
                        aria-hidden
                        style={{
                            position: "absolute",
                            inset: 0,
                            backgroundImage:
                                "repeating-linear-gradient(to bottom, rgba(244,242,237,0.03) 0px, rgba(244,242,237,0.03) 1px, transparent 2px, transparent 4px)",
                            opacity: 0.32,
                            pointerEvents: "none",
                        }}
                    />
                )}

                {showScore && !(isCompact && isGameOver) && (
                    <div
                        style={{
                            position: "absolute",
                            top: 8,
                            left: "50%",
                            transform: "translateX(-50%)",
                            zIndex: 6,
                            color: milestoneBlip ? accentColor : "rgba(244,242,237,0.6)",
                            transition: "color 0.25s ease",
                            fontFamily: resolvedFontFamily,
                            fontWeight: 400,
                            fontSize: "12px",
                            letterSpacing: "0em",
                            lineHeight: "1.2em",
                            textTransform: "uppercase",
                        }}
                    >
                        FRAME {scoreText}
                    </div>
                )}

                {isPlaying && !isGameOver && !isCompact && (
                    <div
                        aria-hidden
                        style={{
                            position: "absolute",
                            top: 8,
                            left: 10,
                            zIndex: 6,
                            display: "flex",
                            alignItems: "center",
                            gap: 5,
                            opacity: runCycle % 2 === 0 ? 1 : 0.45,
                        }}
                    >
                        <div
                            style={{
                                width: 6,
                                height: 6,
                                borderRadius: "50%",
                                background: "rgb(219,57,3)",
                            }}
                        />
                        <div
                            style={{
                                color: "rgba(244,242,237,0.6)",
                                fontFamily: resolvedFontFamily,
                                fontSize: 11,
                                fontWeight: 400,
                                letterSpacing: "-0.05em",
                                textTransform: "uppercase",
                            }}
                        >
                            REC
                        </div>
                    </div>
                )}

                {showGroundLine && (
                    <div
                        aria-hidden
                        style={{
                            position: "absolute",
                            left: 0,
                            right: 0,
                            top: groundY - 2,
                            height: 4,
                            backgroundColor: groundColor,
                            backgroundImage:
                                "repeating-linear-gradient(to right, transparent 0px, transparent 8px, rgba(10,10,10,0.45) 8px, rgba(10,10,10,0.45) 10px, transparent 10px, transparent 16px), linear-gradient(to bottom, rgba(244,242,237,0.18), rgba(244,242,237,0.08))",
                            backgroundPosition: `${-groundOffset}px 0px, 0px 0px`,
                            backgroundSize: "24px 4px, 100% 100%",
                            backgroundRepeat: "repeat, no-repeat",
                            opacity: Math.max(0, Math.min(1, groundOpacity)),
                            maskImage: `linear-gradient(to right, transparent 0%, black ${Math.max(
                                0,
                                Math.min(45, groundFade)
                            )}%, black ${Math.max(
                                55,
                                Math.min(100, 100 - Math.max(0, Math.min(45, groundFade)))
                            )}%, transparent 100%)`,
                            WebkitMaskImage: `linear-gradient(to right, transparent 0%, black ${Math.max(
                                0,
                                Math.min(45, groundFade)
                            )}%, black ${Math.max(
                                55,
                                Math.min(100, 100 - Math.max(0, Math.min(45, groundFade)))
                            )}%, transparent 100%)`,
                            zIndex: 3,
                        }}
                    />
                )}

                {showGroundLine && (
                    <div
                        aria-hidden
                        style={{
                            position: "absolute",
                            left: 0,
                            right: 0,
                            top: groundY + 7,
                            height: 2,
                            backgroundImage:
                                "repeating-linear-gradient(to right, rgba(244,242,237,0.22) 0px, rgba(244,242,237,0.22) 4px, transparent 4px, transparent 24px)",
                            backgroundPosition: `${-parallaxOffset}px 0px`,
                            opacity: Math.max(0, Math.min(1, groundOpacity)) * 0.55,
                            maskImage: `linear-gradient(to right, transparent 0%, black ${Math.max(
                                0,
                                Math.min(45, groundFade)
                            )}%, black ${Math.max(
                                55,
                                Math.min(100, 100 - Math.max(0, Math.min(45, groundFade)))
                            )}%, transparent 100%)`,
                            WebkitMaskImage: `linear-gradient(to right, transparent 0%, black ${Math.max(
                                0,
                                Math.min(45, groundFade)
                            )}%, black ${Math.max(
                                55,
                                Math.min(100, 100 - Math.max(0, Math.min(45, groundFade)))
                            )}%, transparent 100%)`,
                            pointerEvents: "none",
                            zIndex: 2,
                        }}
                    />
                )}

                {puffs.map((puff) => (
                    <div
                        key={puff.id}
                        aria-hidden
                        style={{
                            position: "absolute",
                            left: puff.x - 18,
                            top: groundY - 6,
                            width: 20,
                            height: 5,
                            borderRadius: "50%",
                            background: "rgba(244,242,237,0.45)",
                            animation: "filmRunnerPuff 0.42s ease-out forwards",
                            pointerEvents: "none",
                            zIndex: 4,
                        }}
                    />
                ))}

                <div
                    style={{
                        position: "absolute",
                        left: runnerX,
                        top: groundY - runnerH,
                        width: runnerW,
                        height: runnerH,
                        zIndex: 4,
                        transform: `translate3d(0px, ${-runnerY}px, 0px)`,
                        willChange: "transform",
                    }}
                >
                    <svg
                        viewBox="0 0 18 20"
                        width="100%"
                        height="100%"
                        style={{
                            display: "block",
                            overflow: "visible",
                            transform: isJumping
                                ? "rotate(-8deg)"
                                : runCycle % 2 === 0
                                  ? "none"
                                  : "translateY(-1px)",
                            transformOrigin: "50% 100%",
                        }}
                    >
                        <circle cx="5" cy="4.2" r="3" fill="none" stroke={characterColor} strokeWidth="1.8" />
                        <circle cx="11.6" cy="4.2" r="3" fill="none" stroke={characterColor} strokeWidth="1.8" />
                        <circle cx="5" cy="4.2" r="0.9" fill={characterColor} />
                        <circle cx="11.6" cy="4.2" r="0.9" fill={characterColor} />
                        <rect x="2" y="7.2" width="11.2" height="6.8" rx="1.5" fill={characterColor} />
                        <rect x="13.2" y="8.6" width="4.3" height="4" rx="1" fill={characterColor} />
                        <circle cx="4" cy="9.4" r="1" fill={accentColor} />
                        <rect
                            x="5"
                            y={isJumping ? 16.5 : runCycle % 2 === 0 ? 14 : 16}
                            width="2.2"
                            height={isJumping ? 3.5 : runCycle % 2 === 0 ? 6 : 4}
                            rx="1.1"
                            fill={characterColor}
                        />
                        <rect
                            x="9.6"
                            y={isJumping ? 16.5 : runCycle % 2 === 0 ? 16 : 14}
                            width="2.2"
                            height={isJumping ? 3.5 : runCycle % 2 === 0 ? 4 : 6}
                            rx="1.1"
                            fill={characterColor}
                        />
                    </svg>
                </div>

                {displayObstacles.map((obs) => {
                    const y = groundY - obs.height
                    return (
                        <div
                            key={obs.id}
                            style={{
                                position: "absolute",
                                left: 0,
                                top: y,
                                width: obs.width,
                                height: obs.height,
                                zIndex: 4,
                                transform: `translate3d(${obs.x}px, 0px, 0px)`,
                                willChange: "transform",
                            }}
                        >
                            {renderObstacle(obs, obstacleColor, accentColor)}
                        </div>
                    )
                })}

                {coinsEnabled &&
                    coins.map((coin) => (
                        <div
                            key={coin.id}
                            aria-hidden
                            style={{
                                position: "absolute",
                                left: 0,
                                top: coin.y,
                                width: coin.size,
                                height: coin.size,
                                zIndex: 5,
                                perspective: 400,
                                transformStyle: "preserve-3d",
                                pointerEvents: "none",
                                transform: `translate3d(${coin.x}px, 0px, 0px)`,
                                willChange: "transform",
                            }}
                        >
                            <div
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    animation: "filmRunnerCoinSpin 1s linear infinite",
                                    animationDelay: `${coin.spinDelay}s`,
                                    transformOrigin: "50% 50%",
                                }}
                            >
                                <svg
                                    viewBox="0 0 140 140"
                                    width="100%"
                                    height="100%"
                                    style={{ display: "block" }}
                                >
                                    <circle
                                        cx="70"
                                        cy="70"
                                        r="60"
                                        fill="rgba(14,20,22,0.92)"
                                        stroke={coinColor}
                                        strokeWidth="8"
                                    />
                                    <path
                                        d="M 44.65 33.992 L 95.35 33.992 L 95.35 59.341 L 70 59.341 Z M 44.65 59.341 L 70 59.341 L 95.35 84.691 L 44.65 84.691 Z M 44.65 84.691 L 70 84.691 L 70 110.041 Z"
                                        fill={coinColor}
                                    />
                                </svg>
                            </div>
                        </div>
                    ))}

                {collectBursts.map((burst) => (
                    <div
                        key={burst.id}
                        aria-hidden
                        style={{
                            position: "absolute",
                            left: burst.x,
                            top: burst.y,
                            width: burst.size,
                            height: burst.size,
                            zIndex: 5,
                            pointerEvents: "none",
                        }}
                    >
                        <svg
                            viewBox="0 0 140 140"
                            width="100%"
                            height="100%"
                            style={{
                                display: "block",
                                animation: "filmRunnerCoinBurst 0.35s ease-out forwards",
                            }}
                        >
                            <circle
                                cx="70"
                                cy="70"
                                r="60"
                                fill="rgba(14,20,22,0.92)"
                                stroke={coinColor}
                                strokeWidth="8"
                            />
                            <path
                                d="M 44.65 33.992 L 95.35 33.992 L 95.35 59.341 L 70 59.341 Z M 44.65 59.341 L 70 59.341 L 95.35 84.691 L 44.65 84.691 Z M 44.65 84.691 L 70 84.691 L 70 110.041 Z"
                                fill={coinColor}
                            />
                        </svg>
                        <div
                            style={{
                                position: "absolute",
                                left: "50%",
                                top: -6,
                                fontSize: 11,
                                letterSpacing: "-0.05em",
                                color: coinColor,
                                fontFamily: resolvedFontFamily,
                                whiteSpace: "nowrap",
                                animation: "filmRunnerScorePop 0.5s ease-out forwards",
                            }}
                        >
                            +25
                        </div>
                    </div>
                ))}
                </div>

                {!isStarted && (
                    <div style={{ ...playOverlayStyle, fontFamily: resolvedFontFamily }}>
                        <div
                            style={{
                                borderRadius: 999,
                                padding: "5px 14px",
                                background: "rgba(244,242,237,0.08)",
                                border: "1px solid rgba(244,242,237,0.6)",
                                color: "rgb(244,242,237)",
                                fontSize: 11,
                                letterSpacing: "-0.05em",
                                fontFamily: resolvedFontFamily,
                                lineHeight: 1,
                            }}
                        >
                            Play
                        </div>
                    </div>
                )}

                {isGameOver && (
                    <div
                        aria-hidden
                        style={{
                            position: "absolute",
                            inset: 0,
                            background: accentColor,
                            opacity: 0,
                            animation: "filmRunnerFlash 0.35s ease-out",
                            pointerEvents: "none",
                            zIndex: 6,
                        }}
                    />
                )}
                {isGameOver && (
                    <div style={{ ...gameOverOverlayStyle, fontFamily: resolvedFontFamily }}>
                        <div
                            style={{
                                position: "relative",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                            }}
                        >
                            <div
                                style={{
                                    fontSize: isCompact ? 10 : 12,
                                    letterSpacing: "0em",
                                    lineHeight: 1.2,
                                    textTransform: "uppercase",
                                    color: "rgba(244,242,237,0.6)",
                                    animation: "filmRunnerFadeUp 0.3s ease-out 0.08s backwards",
                                }}
                            >
                                CUT
                            </div>
                            <div
                                style={{
                                    fontSize: isCompact ? 22 : 28,
                                    letterSpacing: "-0.05em",
                                    lineHeight: 1.15,
                                    fontFeatureSettings: '"tnum"',
                                    marginTop: 2,
                                    animation: "filmRunnerFadeUp 0.3s ease-out 0.18s backwards",
                                }}
                            >
                                {scoreText}
                            </div>
                            <div
                                style={{
                                    fontSize: isCompact ? 10 : 11,
                                    letterSpacing: "-0.05em",
                                    lineHeight: 1.2,
                                    color: "rgba(244,242,237,0.6)",
                                    marginTop: isCompact ? 2 : 4,
                                    animation: "filmRunnerFadeUp 0.3s ease-out 0.28s backwards",
                                }}
                            >
                                FRAMES · BEST {bestText}
                            </div>
                            <div
                                style={{
                                    fontSize: isCompact ? 10 : 11,
                                    letterSpacing: "-0.05em",
                                    lineHeight: 1.2,
                                    color: "rgba(244,242,237,0.3)",
                                    marginTop: isCompact ? 6 : 16,
                                    animation: "filmRunnerFadeUp 0.3s ease-out 0.4s backwards",
                                }}
                            >
                                TAP FOR ANOTHER TAKE
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

function renderObstacle(obs: Obstacle, obstacleColor: string, accentColor: string) {
    if (obs.type === "reel") {
        return (
            <svg
                viewBox="0 0 20 20"
                width="100%"
                height="100%"
                preserveAspectRatio="xMidYMax meet"
                style={{ display: "block", overflow: "visible" }}
            >
                <circle cx="10" cy="10" r="8.6" fill="none" stroke={obstacleColor} strokeWidth="2" />
                <circle cx="10" cy="10" r="1.7" fill={obstacleColor} />
                <line x1="10" y1="8.3" x2="10" y2="2.6" stroke={obstacleColor} strokeWidth="1.2" />
                <line x1="8.5" y1="10.9" x2="3.6" y2="13.7" stroke={obstacleColor} strokeWidth="1.2" />
                <line x1="11.5" y1="10.9" x2="16.4" y2="13.7" stroke={obstacleColor} strokeWidth="1.2" />
            </svg>
        )
    }

    if (obs.type === "clapper") {
        return (
            <svg
                viewBox="0 0 16 14"
                width="100%"
                height="100%"
                preserveAspectRatio="xMidYMax meet"
                style={{ display: "block", overflow: "visible" }}
            >
                <g transform="rotate(-14 1.2 6)">
                    <rect x="0.9" y="3" width="14.2" height="3" rx="0.7" fill={obstacleColor} opacity="0.35" />
                    <path d="M 2.2 6 L 3.4 3 L 5.2 3 L 4 6 Z" fill={obstacleColor} />
                    <path d="M 5.8 6 L 7 3 L 8.8 3 L 7.6 6 Z" fill={obstacleColor} />
                    <path d="M 9.4 6 L 10.6 3 L 12.4 3 L 11.2 6 Z" fill={obstacleColor} />
                    <path d="M 13 6 L 14.2 3 L 15.1 3 L 15.1 4.2 L 14.3 6 Z" fill={obstacleColor} />
                </g>
                <rect x="0.9" y="6" width="14.2" height="7.6" rx="1" fill={obstacleColor} />
                <rect x="2.4" y="7.8" width="6.5" height="1.1" rx="0.55" fill="rgba(10,14,16,0.55)" />
                <rect x="2.4" y="10" width="4" height="1.1" rx="0.55" fill="rgba(10,14,16,0.55)" />
                <circle cx="2" cy="6.9" r="0.7" fill={accentColor} />
            </svg>
        )
    }

    if (obs.type === "stand") {
        return (
            <svg
                viewBox="0 0 12 24"
                width="100%"
                height="100%"
                preserveAspectRatio="xMidYMax meet"
                style={{ display: "block", overflow: "visible" }}
            >
                <rect x="2" y="0.5" width="8" height="5" rx="1" fill={obstacleColor} />
                <rect x="3.4" y="1.8" width="5.2" height="2.4" rx="0.4" fill="rgba(10,14,16,0.55)" />
                <circle cx="9" cy="1.7" r="0.7" fill={accentColor} />
                <rect x="5.3" y="5.5" width="1.4" height="12.5" rx="0.7" fill={obstacleColor} />
                <path d="M 6 17.5 L 2.2 23.4" stroke={obstacleColor} strokeWidth="1.4" strokeLinecap="round" fill="none" />
                <path d="M 6 17.5 L 9.8 23.4" stroke={obstacleColor} strokeWidth="1.4" strokeLinecap="round" fill="none" />
                <path d="M 6 17.5 L 6 23.4" stroke={obstacleColor} strokeWidth="1.4" strokeLinecap="round" fill="none" />
            </svg>
        )
    }

    if (obs.type === "tripod") {
        return (
            <svg
                viewBox="0 0 16 22"
                width="100%"
                height="100%"
                preserveAspectRatio="xMidYMax meet"
                style={{ display: "block", overflow: "visible" }}
            >
                <rect x="4" y="0.5" width="7.6" height="4.6" rx="1" fill={obstacleColor} />
                <rect x="11.6" y="1.5" width="2.6" height="2.6" rx="0.5" fill={obstacleColor} opacity="0.8" />
                <circle cx="5.4" cy="1.7" r="0.7" fill={accentColor} />
                <rect x="7" y="5.1" width="1.6" height="2.4" fill={obstacleColor} />
                <path d="M 7.8 7.5 L 3.2 21.4" stroke={obstacleColor} strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <path d="M 7.8 7.5 L 12.4 21.4" stroke={obstacleColor} strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <path d="M 7.8 7.5 L 7.8 21.4" stroke={obstacleColor} strokeWidth="1.5" strokeLinecap="round" fill="none" />
            </svg>
        )
    }

    return (
        <svg
            viewBox="0 0 14 16"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMax meet"
            style={{ display: "block", overflow: "visible" }}
        >
            <circle cx="4.4" cy="4.6" r="1.9" fill={obstacleColor} />
            <circle cx="7" cy="3.4" r="2.2" fill={obstacleColor} />
            <circle cx="9.6" cy="4.6" r="1.9" fill={obstacleColor} />
            <path d="M 2.6 6.2 L 11.4 6.2 L 10.4 15.7 L 3.6 15.7 Z" fill={obstacleColor} />
            <path d="M 5 6.2 L 5.45 15.7" stroke={accentColor} strokeWidth="1.5" fill="none" opacity="0.9" />
            <path d="M 8.8 6.2 L 8.4 15.7" stroke={accentColor} strokeWidth="1.5" fill="none" opacity="0.9" />
        </svg>
    )
}

const overlayBaseStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    zIndex: 7,
    color: "rgb(244,242,237)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    fontSize: 12,
    lineHeight: 1.6,
    letterSpacing: "0.06em",
    padding: 8,
    pointerEvents: "none",
}

const playOverlayStyle: CSSProperties = {
    ...overlayBaseStyle,
    background: "transparent",
    textShadow: "0 1px 8px rgba(0,0,0,0.45)",
}

const gameOverOverlayStyle: CSSProperties = {
    ...overlayBaseStyle,
    background: "transparent",
    textShadow: "0 1px 8px rgba(0,0,0,0.45)",
}

addPropertyControls(FilmRunner, {
    boardWidth: {
        type: ControlType.Number,
        title: "Board Width",
        defaultValue: 250,
        min: 180,
        max: 640,
        step: 2,
        unit: "px",
    },
    boardHeight: {
        type: ControlType.Number,
        title: "Board Height",
        defaultValue: 120,
        min: 90,
        max: 360,
        step: 2,
        unit: "px",
    },
    speed: {
        type: ControlType.Number,
        title: "Speed",
        defaultValue: 180,
        min: 80,
        max: 360,
        step: 5,
    },
    characterColor: {
        type: ControlType.Color,
        title: "Character",
        defaultValue: "rgb(244,242,237)",
    },
    obstacleColor: {
        type: ControlType.Color,
        title: "Obstacle",
        defaultValue: "rgba(244,242,237,0.6)",
    },
    accentColor: {
        type: ControlType.Color,
        title: "Accent",
        defaultValue: "rgb(219,57,3)",
    },
    groundColor: {
        type: ControlType.Color,
        title: "Ground",
        defaultValue: "rgba(244,242,237,0.3)",
    },
    boardBackground: {
        type: ControlType.Color,
        title: "Board BG",
        defaultValue: "rgba(0,0,0,0)",
    },
    borderColor: {
        type: ControlType.Color,
        title: "Border",
        defaultValue: "rgba(244,242,237,0.08)",
    },
    borderTop: {
        type: ControlType.Boolean,
        title: "Top Border",
        defaultValue: false,
        enabledTitle: "On",
        disabledTitle: "Off",
    },
    borderRight: {
        type: ControlType.Boolean,
        title: "Right Border",
        defaultValue: false,
        enabledTitle: "On",
        disabledTitle: "Off",
    },
    borderBottom: {
        type: ControlType.Boolean,
        title: "Bottom Border",
        defaultValue: false,
        enabledTitle: "On",
        disabledTitle: "Off",
    },
    borderLeft: {
        type: ControlType.Boolean,
        title: "Left Border",
        defaultValue: false,
        enabledTitle: "On",
        disabledTitle: "Off",
    },
    cornerRadius: {
        type: ControlType.Number,
        title: "Radius",
        defaultValue: 16,
        min: 0,
        max: 40,
        step: 1,
        unit: "px",
    },
    showScore: {
        type: ControlType.Boolean,
        title: "Score",
        defaultValue: true,
        enabledTitle: "Show",
        disabledTitle: "Hide",
    },
    showScanlines: {
        type: ControlType.Boolean,
        title: "Scanlines",
        defaultValue: false,
        enabledTitle: "On",
        disabledTitle: "Off",
    },
    showGroundLine: {
        type: ControlType.Boolean,
        title: "Ground Line",
        defaultValue: true,
        enabledTitle: "Show",
        disabledTitle: "Hide",
    },
    groundOpacity: {
        type: ControlType.Number,
        title: "Ground Opacity",
        defaultValue: 0.9,
        min: 0,
        max: 1,
        step: 0.05,
    },
    groundFade: {
        type: ControlType.Number,
        title: "Ground Fade",
        defaultValue: 14,
        min: 0,
        max: 45,
        step: 1,
        unit: "%",
    },
    fontFamily: {
        type: ControlType.String,
        title: "Font Family",
        defaultValue: "BDO Grotesk",
        placeholder: "BDO Grotesk",
    },
    coinsEnabled: {
        type: ControlType.Boolean,
        title: "Coins",
        defaultValue: true,
        enabledTitle: "Show",
        disabledTitle: "Hide",
    },
    coinSize: {
        type: ControlType.Number,
        title: "Coin Size",
        defaultValue: 28,
        min: 16,
        max: 72,
        step: 1,
        unit: "px",
    },
    coinColor: {
        type: ControlType.Color,
        title: "Coin",
        defaultValue: "rgb(255,255,255)",
    },
    jumpHoldMs: {
        type: ControlType.Number,
        title: "Jump Hold",
        defaultValue: 150,
        min: 0,
        max: 320,
        step: 5,
        unit: "ms",
    },
    jumpSustainGravity: {
        type: ControlType.Number,
        title: "Jump Boost",
        defaultValue: 0.45,
        min: 0.15,
        max: 1,
        step: 0.05,
    },
    jumpCutStrength: {
        type: ControlType.Number,
        title: "Jump Cut",
        defaultValue: 0.4,
        min: 0,
        max: 1,
        step: 0.05,
    },
    difficulty: {
        type: ControlType.Enum,
        title: "Difficulty",
        defaultValue: "Easy",
        options: ["Easy", "Medium", "Hard"],
        optionTitles: ["Easy", "Medium", "Hard"],
        displaySegmentedControl: true,
    },
})