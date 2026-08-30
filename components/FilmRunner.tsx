"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  startTransition,
  type CSSProperties,
} from "react";

interface Obstacle {
  id: number;
  x: number;
  width: number;
  height: number;
  type: "reel" | "clapper" | "stand" | "popcorn" | "tripod";
}

interface Coin {
  id: number;
  x: number;
  y: number;
  size: number;
  spinDelay: number;
}

interface CollectBurst {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface DustPuff {
  id: number;
  x: number;
  createdAt: number;
}

type DifficultyLevel = "Easy" | "Medium" | "Hard";

interface FilmRunnerProps {
  boardWidth?: number;
  boardHeight?: number;
  speed?: number;
  characterColor?: string;
  obstacleColor?: string;
  accentColor?: string;
  groundColor?: string;
  boardBackground?: string;
  borderColor?: string;
  borderTop?: boolean;
  borderRight?: boolean;
  borderBottom?: boolean;
  borderLeft?: boolean;
  cornerRadius?: number;
  showScore?: boolean;
  showScanlines?: boolean;
  showGroundLine?: boolean;
  groundOpacity?: number;
  groundFade?: number;
  fontFamily?: string;
  coinsEnabled?: boolean;
  coinColor?: string;
  coinSize?: number;
  jumpHoldMs?: number;
  jumpSustainGravity?: number;
  jumpCutStrength?: number;
  difficulty?: DifficultyLevel;
  className?: string;
}

function formatScore(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(4, "0");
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
};

function randomObstacle(id: number, startX: number, maxHeight: number): Obstacle {
  const types: Obstacle["type"][] = ["reel", "clapper", "stand", "popcorn", "tripod"];
  const type = types[Math.floor(Math.random() * types.length)];
  const sizes = OBSTACLE_SIZES[type];
  const height = Math.round(
    Math.max(
      12,
      Math.min(maxHeight, sizes.minHeight + Math.random() * (sizes.maxHeight - sizes.minHeight))
    )
  );
  const width = type === "reel" ? height : sizes.width;
  return { id, x: startX, width, height, type };
}

export default function FilmRunner({
  boardWidth = 320,
  boardHeight = 160,
  speed = 180,
  characterColor = "rgb(244,242,237)",
  obstacleColor = "rgba(244,242,237,0.6)",
  accentColor = "rgb(219,57,3)",
  groundColor = "rgba(244,242,237,0.3)",
  boardBackground = "rgba(0,0,0,0)",
  borderColor = "rgba(244,242,237,0.08)",
  borderTop = false,
  borderRight = false,
  borderBottom = false,
  borderLeft = false,
  cornerRadius = 16,
  showScore = true,
  showScanlines = false,
  showGroundLine = true,
  groundOpacity = 0.9,
  groundFade = 14,
  fontFamily = "BDO Grotesk Variable",
  coinsEnabled = true,
  coinColor = "rgb(255,255,255)",
  coinSize = 28,
  jumpHoldMs = 150,
  jumpSustainGravity = 0.45,
  jumpCutStrength = 0.4,
  difficulty = "Easy",
  className = "",
}: FilmRunnerProps) {
  const [viewportWidth, setViewportWidth] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const update = () => setViewportWidth(window.innerWidth);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const isCompact = (viewportWidth ?? Infinity) <= 480;

  const safeWidth = isCompact
    ? Math.max(150, Math.min(160, Math.floor(boardWidth)))
    : Math.max(180, Math.floor(boardWidth));
  const safeHeight = isCompact
    ? Math.max(90, Math.min(96, Math.floor(boardHeight)))
    : Math.max(90, Math.floor(boardHeight));
  const groundY = safeHeight - 16;
  const baseJumpVelocity = 350;
  const runnerX = 24;
  const runnerW = 18;
  const runnerH = 20;
  const safeCoinSize = Math.max(16, Math.min(72, Math.floor(coinSize)));

  const [isStarted, setIsStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [runnerY, setRunnerY] = useState(0);
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const [coins, setCoins] = useState<Coin[]>([]);
  const [collectBursts, setCollectBursts] = useState<CollectBurst[]>([]);
  const [puffs, setPuffs] = useState<DustPuff[]>([]);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [runCycle, setRunCycle] = useState(0);
  const [groundOffset, setGroundOffset] = useState(0);

  const boardRef = useRef<HTMLDivElement | null>(null);
  const obstacleIdRef = useRef(1);
  const runnerYRef = useRef(0);
  const runnerVRef = useRef(0);
  const scoreRef = useRef(0);
  const obstaclesRef = useRef<Obstacle[]>([]);
  const coinsRef = useRef<Coin[]>([]);
  const collectBurstsRef = useRef<(CollectBurst & { createdAt: number })[]>([]);
  const groundOffsetRef = useRef(0);
  const spawnTimerRef = useRef(0);
  const nextSpawnRef = useRef(850);
  const coinSpawnTimerRef = useRef(0);
  const nextCoinSpawnRef = useRef(900);
  const coinIdRef = useRef(1);
  const burstIdRef = useRef(1);
  const legTimerRef = useRef(0);
  const jumpHeldRef = useRef(false);
  const jumpHoldElapsedRef = useRef(0);
  const jumpBufferRef = useRef(0);
  const bestRef = useRef(0);
  const gameOverAtRef = useRef(0);
  const wasAirborneRef = useRef(false);
  const puffIdRef = useRef(1);
  const puffsRef = useRef<DustPuff[]>([]);
  const parallaxRef = useRef(0);
  const runCycleRef = useRef(0);

  const difficultyConfig = useMemo(() => {
    const activeDifficulty: DifficultyLevel = difficulty || "Easy";
    if (activeDifficulty === "Easy") {
      return {
        speedMultiplier: 0.72,
        rampMultiplier: 0.45,
        obstacleSpacingMultiplier: 1.45,
        jumpVelocityMultiplier: 1.08,
      };
    }
    if (activeDifficulty === "Medium") {
      return {
        speedMultiplier: 0.88,
        rampMultiplier: 0.7,
        obstacleSpacingMultiplier: 1.2,
        jumpVelocityMultiplier: 1.03,
      };
    }
    return {
      speedMultiplier: 1,
      rampMultiplier: 1,
      obstacleSpacingMultiplier: 1,
      jumpVelocityMultiplier: 1,
    };
  }, [difficulty]);

  const jumpVelocity = baseJumpVelocity * difficultyConfig.jumpVelocityMultiplier;

  const resetGame = useCallback(
    (playImmediately: boolean) => {
      obstacleIdRef.current = 1;
      runnerYRef.current = 0;
      runnerVRef.current = 0;
      scoreRef.current = 0;
      obstaclesRef.current = [];
      coinsRef.current = [];
      collectBurstsRef.current = [];
      groundOffsetRef.current = 0;
      spawnTimerRef.current = 0;
      nextSpawnRef.current = 800 * difficultyConfig.obstacleSpacingMultiplier;
      coinSpawnTimerRef.current = 0;
      nextCoinSpawnRef.current = 900;
      legTimerRef.current = 0;
      jumpHeldRef.current = false;
      jumpHoldElapsedRef.current = 0;
      jumpBufferRef.current = 0;
      wasAirborneRef.current = false;
      puffsRef.current = [];
      parallaxRef.current = 0;
      runCycleRef.current = 0;

      startTransition(() => {
        setRunnerY(0);
        setObstacles([]);
        setCoins([]);
        setCollectBursts([]);
        setPuffs([]);
        setParallaxOffset(0);
        setScore(0);
        setRunCycle(0);
        setGroundOffset(0);
        setIsGameOver(false);
        setIsStarted(playImmediately);
        setIsPlaying(playImmediately);
      });
    },
    [difficultyConfig.obstacleSpacingMultiplier]
  );

  const triggerJump = useCallback(() => {
    if (!isPlaying || isGameOver) return;
    if (runnerYRef.current > 0.5 || runnerVRef.current > 0) {
      jumpBufferRef.current = 130;
      return;
    }
    jumpHoldElapsedRef.current = 0;
    runnerVRef.current = jumpVelocity;
  }, [isGameOver, isPlaying, jumpVelocity]);

  const releaseJumpHold = useCallback(() => {
    if (isPlaying && !isGameOver && runnerVRef.current > 0) {
      const cutFactor = Math.max(0, Math.min(1, jumpCutStrength));
      const cutVelocity = jumpVelocity * cutFactor;
      runnerVRef.current = Math.min(runnerVRef.current, cutVelocity);
    }
    jumpHeldRef.current = false;
  }, [isGameOver, isPlaying, jumpCutStrength, jumpVelocity]);

  const handleBoardAction = useCallback(() => {
    if (isGameOver) {
      if (Date.now() - gameOverAtRef.current < 350) return;
      resetGame(true);
      boardRef.current?.focus();
      return;
    }

    if (!isStarted) {
      resetGame(true);
      boardRef.current?.focus();
      return;
    }

    triggerJump();
  }, [isGameOver, isStarted, resetGame, triggerJump]);

  useEffect(() => {
    resetGame(false);
  }, [safeHeight, safeWidth, resetGame]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const stored = Number(window.localStorage.getItem("filmRunnerBest"));
      if (Number.isFinite(stored) && stored > 0) {
        bestRef.current = Math.floor(stored);
        setBest(bestRef.current);
      }
    } catch {
      // localStorage unavailable (private browsing)
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!isPlaying || isGameOver) return;

    const gravity = 900;
    const baseSpeed = Math.max(80, speed) * difficultyConfig.speedMultiplier;

    const stepGame = (stepMs: number): boolean => {
      const dt = stepMs / 1000;
      const dynamicSpeed = baseSpeed + scoreRef.current * 0.9 * difficultyConfig.rampMultiplier;
      const maxHoldSeconds = Math.max(0, jumpHoldMs) / 1000;
      const sustainScale = Math.max(0.15, Math.min(1, jumpSustainGravity));
      const canSustainJump =
        jumpHeldRef.current &&
        jumpHoldElapsedRef.current < maxHoldSeconds &&
        runnerVRef.current > 0;
      const activeGravity = canSustainJump ? gravity * sustainScale : gravity;

      if (canSustainJump) jumpHoldElapsedRef.current += dt;
      runnerVRef.current -= activeGravity * dt;
      runnerYRef.current = Math.max(0, runnerYRef.current + runnerVRef.current * dt);
      if (runnerYRef.current <= 0) runnerVRef.current = Math.max(0, runnerVRef.current);

      const grounded = runnerYRef.current <= 0.5 && runnerVRef.current <= 0;
      if (grounded && wasAirborneRef.current) {
        puffsRef.current.push({
          id: puffIdRef.current++,
          x: runnerX + runnerW / 2,
          createdAt: Date.now(),
        });
      }
      wasAirborneRef.current = !grounded;
      if (jumpBufferRef.current > 0) {
        jumpBufferRef.current -= stepMs;
        if (grounded) {
          jumpBufferRef.current = 0;
          jumpHoldElapsedRef.current = 0;
          runnerVRef.current = jumpVelocity;
        }
      }
      puffsRef.current = puffsRef.current.filter((p) => Date.now() - p.createdAt < 450);

      scoreRef.current += dt * (10 + dynamicSpeed * 0.02);

      spawnTimerRef.current += stepMs;
      if (spawnTimerRef.current >= nextSpawnRef.current) {
        const spawnX = safeWidth + 10;
        const spawnZoneBlocked = coinsRef.current.some(
          (coin) => coin.x + coin.size > spawnX - 24 && coin.x < spawnX + 40
        );
        if (spawnZoneBlocked) {
          spawnTimerRef.current = nextSpawnRef.current;
        } else {
          spawnTimerRef.current = 0;
          nextSpawnRef.current =
            (620 + Math.random() * 720) * difficultyConfig.obstacleSpacingMultiplier;
          const newObstacle = randomObstacle(
            obstacleIdRef.current++,
            spawnX,
            Math.max(18, safeHeight - 56)
          );
          obstaclesRef.current = [...obstaclesRef.current, newObstacle];
        }
      }

      obstaclesRef.current = obstaclesRef.current
        .map((obs) => ({ ...obs, x: obs.x - dynamicSpeed * dt }))
        .filter((obs) => obs.x + obs.width > -20);
      coinsRef.current = coinsRef.current
        .map((coin) => ({ ...coin, x: coin.x - dynamicSpeed * dt }))
        .filter((coin) => coin.x + coin.size > -20);
      groundOffsetRef.current = (groundOffsetRef.current + dynamicSpeed * dt) % 24;
      parallaxRef.current = (parallaxRef.current + dynamicSpeed * 0.55 * dt) % 24;

      if (coinsEnabled) {
        coinSpawnTimerRef.current += stepMs;
        if (coinSpawnTimerRef.current >= nextCoinSpawnRef.current) {
          coinSpawnTimerRef.current = 0;
          nextCoinSpawnRef.current = 1300 + Math.random() * 1000;
          if (coinsRef.current.length <= 3) {
            const runCount = Math.random() < 0.35 ? 2 + Math.floor(Math.random() * 2) : 1;
            const maxHoldSeconds = Math.max(0, jumpHoldMs) / 1000;
            const sustainScale = Math.max(0.15, Math.min(1, jumpSustainGravity));
            const sustainGravity = 900 * sustainScale;
            const v0 = jumpVelocity;
            const sustainWindowTime = Math.min(maxHoldSeconds, v0 / sustainGravity);
            const h1 =
              v0 * sustainWindowTime -
              0.5 * sustainGravity * sustainWindowTime * sustainWindowTime;
            const vAfterSustain = Math.max(0, v0 - sustainGravity * sustainWindowTime);
            const h2 = (vAfterSustain * vAfterSustain) / (2 * 900);
            const maxJumpHeight = h1 + h2;
            const runnerTopAtGround = groundY - runnerH;
            const groundLaneTop = groundY - safeCoinSize - 2;
            const comfortableReach = Math.min(
              maxJumpHeight * 0.7,
              groundY - 30 - safeCoinSize
            );
            const jumpLaneTop = Math.min(
              groundLaneTop,
              Math.max(26, Math.round(runnerTopAtGround - comfortableReach))
            );
            const laneTop = Math.random() < 0.5 ? groundLaneTop : jumpLaneTop;
            const runStart = safeWidth + 14;
            const runEnd = runStart + runCount * (safeCoinSize + 14);
            const blocked = obstaclesRef.current.some(
              (obs) => runStart < obs.x + obs.width + 24 && runEnd > obs.x - 24
            );
            if (!blocked) {
              for (let i = 0; i < runCount; i++) {
                coinsRef.current.push({
                  id: coinIdRef.current++,
                  x: runStart + i * (safeCoinSize + 14),
                  y: laneTop,
                  size: safeCoinSize,
                  spinDelay: -Math.random() * 0.9,
                });
              }
            }
          }
        }
      } else {
        coinsRef.current = [];
        collectBurstsRef.current = [];
      }

      const runnerRect = {
        x: runnerX + 2,
        y: groundY - runnerH - runnerYRef.current + 2,
        w: runnerW - 4,
        h: runnerH - 2,
      };
      const coinReach = {
        x: runnerX - 2,
        y: groundY - runnerH - runnerYRef.current - 2,
        w: runnerW + 4,
        h: runnerH + 4,
      };

      const hit = obstaclesRef.current.some((obs) => {
        const obsRect = {
          x: obs.x + 2.5,
          y: groundY - obs.height + 2.5,
          w: Math.max(2, obs.width - 5),
          h: Math.max(2, obs.height - 2.5),
        };
        return (
          runnerRect.x < obsRect.x + obsRect.w &&
          runnerRect.x + runnerRect.w > obsRect.x &&
          runnerRect.y < obsRect.y + obsRect.h &&
          runnerRect.y + runnerRect.h > obsRect.y
        );
      });

      const remainingCoins: Coin[] = [];
      for (const coin of coinsRef.current) {
        const hitCoin =
          coinReach.x < coin.x + coin.size &&
          coinReach.x + coinReach.w > coin.x &&
          coinReach.y < coin.y + coin.size &&
          coinReach.y + coinReach.h > coin.y;

        if (hitCoin) {
          scoreRef.current += 25;
          collectBurstsRef.current.push({
            id: burstIdRef.current++,
            x: coin.x,
            y: coin.y,
            size: coin.size,
            createdAt: Date.now(),
          });
        } else {
          remainingCoins.push(coin);
        }
      }
      coinsRef.current = remainingCoins;
      collectBurstsRef.current = collectBurstsRef.current.filter(
        (burst) => Date.now() - burst.createdAt < 500
      );

      legTimerRef.current += stepMs;
      if (legTimerRef.current >= 120) {
        legTimerRef.current = 0;
        runCycleRef.current += 1;
      }

      return hit;
    };

    const finishRun = () => {
      gameOverAtRef.current = Date.now();
      const finalScore = Math.floor(scoreRef.current);
      const nextBest = Math.max(bestRef.current, finalScore);
      bestRef.current = nextBest;
      try {
        window.localStorage.setItem("filmRunnerBest", String(nextBest));
      } catch {
        // private browsing
      }
      setIsPlaying(false);
      setIsGameOver(true);
      setBest(nextBest);
    };

    const flushFrame = () => {
      setRunnerY(runnerYRef.current);
      setObstacles(obstaclesRef.current);
      setCoins(coinsRef.current);
      setCollectBursts(collectBurstsRef.current);
      setPuffs(puffsRef.current);
      setParallaxOffset(parallaxRef.current);
      setScore(Math.floor(scoreRef.current));
      setGroundOffset(groundOffsetRef.current);
      setRunCycle(runCycleRef.current);
    };

    let rafId = 0;
    let last = performance.now();
    const loop = (now: number) => {
      let frameMs = Math.min(100, now - last);
      last = now;
      let ended = false;
      while (frameMs > 0 && !ended) {
        const stepMs = Math.min(frameMs, 20);
        frameMs -= stepMs;
        ended = stepGame(stepMs);
      }
      flushFrame();
      if (ended) {
        finishRun();
        return;
      }
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => window.cancelAnimationFrame(rafId);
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
    coinsEnabled,
  ]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code !== "Space") return;
      if (!(isFocused || isHovered)) return;
      event.preventDefault();
      if (!jumpHeldRef.current) {
        handleBoardAction();
      }
      jumpHeldRef.current = true;
    };

    const onKeyUp = (event: KeyboardEvent) => {
      if (event.code !== "Space") return;
      releaseJumpHold();
    };

    window.addEventListener("keydown", onKeyDown, { passive: false });
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [handleBoardAction, isFocused, isHovered, isPlaying, releaseJumpHold]);

  const scoreText = useMemo(() => formatScore(score), [score]);
  const bestText = useMemo(() => formatScore(best), [best]);
  const isJumping = runnerY > 0.5;
  const resolvedFontFamily = useMemo(() => `"${fontFamily}", sans-serif`, [fontFamily]);
  const displayObstacles = obstacles;
  const milestoneBlip = isPlaying && !isGameOver && score >= 100 && score % 100 < 8;

  return (
    <div
      className={className}
      style={
        {
          position: "relative",
          width: safeWidth,
          display: "flex",
          flexDirection: "column",
          userSelect: "none",
          WebkitUserSelect: "none",
          gap: 8,
          WebkitTextSizeAdjust: "100%",
          textSizeAdjust: "100%",
        } as CSSProperties
      }
    >
      <div
        ref={boardRef}
        role="button"
        aria-label="Film runner game board"
        tabIndex={0}
        onFocus={() => startTransition(() => setIsFocused(true))}
        onBlur={() => {
          releaseJumpHold();
          startTransition(() => setIsFocused(false));
        }}
        onMouseEnter={() => startTransition(() => setIsHovered(true))}
        onMouseLeave={() => {
          releaseJumpHold();
          startTransition(() => setIsHovered(false));
        }}
        onPointerDown={() => {
          handleBoardAction();
          if (isPlaying && !isGameOver) {
            jumpHeldRef.current = true;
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
              top: groundY - runnerH - runnerY,
              width: runnerW,
              height: runnerH,
              zIndex: 5,
              transition: "transform 0.08s ease-out",
            }}
          >
            {isJumping ? (
              <svg viewBox="0 0 18 20" width="100%" height="100%">
                <rect x="2" y="1" width="14" height="14" rx="2" fill={characterColor} />
                <rect x="5" y="4" width="8" height="4" rx="0.5" fill="rgba(10,14,16,0.65)" />
                <rect x="2" y="10" width="14" height="2" fill={accentColor} />
                <circle cx="5" cy="6" r="0.8" fill={accentColor} />
                <circle cx="13" cy="6" r="0.8" fill={accentColor} />
                {/* Legs bent in jump */}
                <path d="M 5 15 L 3 18" stroke={characterColor} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M 13 15 L 15 18" stroke={characterColor} strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 18 20" width="100%" height="100%">
                <rect x="2" y="2" width="14" height="13" rx="2" fill={characterColor} />
                <rect x="5" y="5" width="8" height="4" rx="0.5" fill="rgba(10,14,16,0.65)" />
                <rect x="2" y="11" width="14" height="2" fill={accentColor} />
                <circle cx="5" cy="7" r="0.8" fill={accentColor} />
                <circle cx="13" cy="7" r="0.8" fill={accentColor} />
                {/* Animated Running Legs */}
                {runCycle % 2 === 0 ? (
                  <>
                    <path d="M 6 15 L 4 19" stroke={characterColor} strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M 12 15 L 14 18" stroke={characterColor} strokeWidth="2.2" strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    <path d="M 6 15 L 8 18" stroke={characterColor} strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M 12 15 L 10 19" stroke={characterColor} strokeWidth="2.2" strokeLinecap="round" />
                  </>
                )}
              </svg>
            )}
          </div>

          {displayObstacles.map((obs) => (
            <div
              key={obs.id}
              style={{
                position: "absolute",
                left: obs.x,
                top: groundY - obs.height,
                width: obs.width,
                height: obs.height,
                zIndex: 4,
              }}
            >
              <ObstacleSvg obs={obs} obstacleColor={obstacleColor} accentColor={accentColor} />
            </div>
          ))}

          {coins.map((coin) => (
            <div
              key={coin.id}
              style={{
                position: "absolute",
                left: coin.x,
                top: coin.y,
                width: coin.size,
                height: coin.size,
                animation: "filmRunnerCoinSpin 1s linear infinite",
                animationDelay: `${coin.spinDelay}s`,
                zIndex: 4,
              }}
            >
              <svg viewBox="0 0 16 16" width="100%" height="100%">
                <circle cx="8" cy="8" r="7" fill={coinColor} opacity="0.15" />
                <circle cx="8" cy="8" r="5.5" stroke={coinColor} strokeWidth="1.2" fill="none" />
                {/* Little film reel holes inside the coin */}
                <circle cx="8" cy="4.5" r="1.1" fill={coinColor} />
                <circle cx="8" cy="11.5" r="1.1" fill={coinColor} />
                <circle cx="4.5" cy="8" r="1.1" fill={coinColor} />
                <circle cx="11.5" cy="8" r="1.1" fill={coinColor} />
                <circle cx="8" cy="8" r="1.8" fill={accentColor} />
              </svg>
            </div>
          ))}

          {collectBursts.map((burst) => (
            <div
              key={burst.id}
              style={{
                position: "absolute",
                left: burst.x,
                top: burst.y,
                width: burst.size,
                height: burst.size,
                animation: "filmRunnerCoinBurst 0.35s ease-out forwards",
                pointerEvents: "none",
                zIndex: 5,
              }}
            >
              <svg viewBox="0 0 16 16" width="100%" height="100%">
                <circle cx="8" cy="8" r="6" stroke={accentColor} strokeWidth="1.5" fill="none" />
              </svg>
            </div>
          ))}
        </div>

        {/* Start Game Overlay */}
        {!isStarted && (
          <div style={playOverlayStyle}>
            <div style={{ pointerEvents: "auto" }}>
              <div
                style={{
                  fontFamily: resolvedFontFamily,
                  fontSize: 13,
                  fontWeight: 500,
                  letterSpacing: "0.1em",
                  marginBottom: 6,
                  color: "#db3903",
                  textTransform: "uppercase",
                  animation: "filmRunnerFlash 0.9s infinite alternate",
                }}
              >
                INSERT COIN
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: "rgba(244,242,237,0.45)",
                  textTransform: "uppercase",
                }}
              >
                Press SPACE or TAP to edit
              </div>
            </div>
          </div>
        )}

        {/* Game Over Overlay */}
        {isGameOver && (
          <div style={gameOverOverlayStyle}>
            <div style={{ pointerEvents: "auto" }}>
              <div
                style={{
                  fontFamily: resolvedFontFamily,
                  fontSize: 13,
                  fontWeight: 500,
                  letterSpacing: "0.1em",
                  marginBottom: 6,
                  color: "#db3903",
                  textTransform: "uppercase",
                }}
              >
                CUT COMPLETED
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: "rgba(244,242,237,0.45)",
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}
              >
                FINAL SCORE: {scoreText}
              </div>
              <div
                style={{
                  fontSize: 9,
                  border: "1px solid rgba(244,242,237,0.2)",
                  padding: "4px 8px",
                  borderRadius: 4,
                  display: "inline-block",
                  color: "rgba(244,242,237,0.85)",
                  background: "rgba(10,10,10,0.8)",
                }}
              >
                SPACE or TAP to re-render
              </div>
            </div>
          </div>
        )}
      </div>

      {showScore && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "0 4px",
            color: "rgba(244,242,237,0.35)",
            fontFamily: resolvedFontFamily,
            fontSize: 10,
            textTransform: "uppercase",
          }}
        >
          <div>HI-SCORE {bestText}</div>
          <div>DIFF {difficulty}</div>
        </div>
      )}
    </div>
  );
}

function ObstacleSvg({
  obs,
  obstacleColor,
  accentColor,
}: {
  obs: Obstacle;
  obstacleColor: string;
  accentColor: string;
}) {
  if (obs.type === "reel") {
    return (
      <svg
        viewBox="0 0 16 16"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMax meet"
        style={{ display: "block", overflow: "visible" }}
      >
        <circle cx="8" cy="8" r="7.5" stroke={obstacleColor} strokeWidth="1.2" fill="rgba(10,14,16,0.3)" />
        <circle cx="8" cy="8" r="3.2" stroke={obstacleColor} strokeWidth="1.2" fill="none" />
        {/* Core holes */}
        <circle cx="8" cy="3.5" r="1.1" fill={obstacleColor} />
        <circle cx="8" cy="12.5" r="1.1" fill={obstacleColor} />
        <circle cx="3.5" cy="8" r="1.1" fill={obstacleColor} />
        <circle cx="12.5" cy="8" r="1.1" fill={obstacleColor} />
        {/* Tiny color dot indicator */}
        <circle cx="8" cy="8" r="0.75" fill={accentColor} />
      </svg>
    );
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
    );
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
    );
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
    );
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
  );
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
};

const playOverlayStyle: CSSProperties = {
  ...overlayBaseStyle,
  background: "transparent",
  textShadow: "0 1px 8px rgba(0,0,0,0.45)",
};

const gameOverOverlayStyle: CSSProperties = {
  ...overlayBaseStyle,
  background: "transparent",
  textShadow: "0 1px 8px rgba(0,0,0,0.45)",
};
