import { useCallback, useEffect, useRef, useState } from 'react';
import { SPEAKER_PROMPTS } from '@/data/initiatives';
import type { SpeechSessionResult } from '@/types';

export type BoothPhase = 'idle' | 'recording' | 'completed';
export type BoothMode = 'mic' | 'fallback';

interface BrowserSpeechRecognitionEvent {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [index: number]: {
        transcript: string;
      };
    };
  };
}

interface BrowserSpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => BrowserSpeechRecognition;

const TARGET_DURATION_SEC = 30;
const FILLER_REGEX = /\b(um+|uh+|like|actually|basically|literally|you know)\b/gi;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

function getAudioContextCtor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

export function analyzeTranscript(text: string, durationSec: number) {
  const cleaned = text.trim();
  const words = cleaned ? cleaned.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const safeDuration = Math.max(durationSec, 1);
  const wpm = wordCount > 0 ? Math.round((wordCount / safeDuration) * 60) : 0;
  const fillerMatches = cleaned.match(FILLER_REGEX);
  const fillerCount = fillerMatches ? fillerMatches.length : 0;
  return { wordCount, wpm, fillerCount };
}

export function useSpeakerBooth(
  onSessionComplete: (session: SpeechSessionResult) => void,
) {
  const micSupported =
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    Boolean(getAudioContextCtor());
  const speechSupported = Boolean(getSpeechRecognitionCtor());

  const [promptIndex, setPromptIndex] = useState(0);
  const [phase, setPhase] = useState<BoothPhase>('idle');
  const [mode, setMode] = useState<BoothMode>(micSupported ? 'mic' : 'fallback');
  const [secondsLeft, setSecondsLeft] = useState(TARGET_DURATION_SEC);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [statusNotice, setStatusNotice] = useState<string | null>(
    micSupported
      ? speechSupported
        ? null
        : 'Microphone waveform is ready. Live speech-to-text is unavailable in this browser—use the optional notes box after your 30s drill.'
      : 'Microphone API is unavailable in this browser. Using Timed Practice + Self-Evaluation mode (no simulated scores).',
  );
  const [lastResult, setLastResult] = useState<SpeechSessionResult | null>(null);
  const [audioLevel, setAudioLevel] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const startedAtRef = useRef<number>(0);
  const finalTranscriptRef = useRef<string>('');
  const interimTranscriptRef = useRef<string>('');
  const phaseRef = useRef<BoothPhase>('idle');
  const modeRef = useRef<BoothMode>(mode);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const stopHardware = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors if recognition already halted
      }
      recognitionRef.current = null;
    }
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setAudioLevel(0);
  }, []);

  useEffect(() => {
    return () => stopHardware();
  }, [stopHardware]);

  const drawIdleCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(129, 140, 248, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();
  }, []);

  useEffect(() => {
    if (phase === 'idle') {
      drawIdleCanvas();
    }
  }, [phase, drawIdleCanvas]);

  const finalizeSession = useCallback(
    (overrideFallback?: boolean) => {
      if (phaseRef.current !== 'recording') return;
      stopHardware();

      const elapsedSec = Math.max(
        1,
        Math.min(
          TARGET_DURATION_SEC,
          Math.round((Date.now() - startedAtRef.current) / 1000) || TARGET_DURATION_SEC,
        ),
      );
      const combined = `${finalTranscriptRef.current} ${interimTranscriptRef.current}`.trim();
      const { wordCount, wpm, fillerCount } = analyzeTranscript(combined, elapsedSec);
      const usedFallback = overrideFallback ?? modeRef.current === 'fallback';

      const result: SpeechSessionResult = {
        id: `booth-${Date.now()}`,
        promptTopic: SPEAKER_PROMPTS[promptIndex] ?? SPEAKER_PROMPTS[0],
        durationSec: elapsedSec,
        wordCount,
        wpm,
        fillerCount,
        transcript: combined,
        usedFallbackTimer: usedFallback,
        completedAt: new Date().toISOString(),
      };

      setTranscript(combined);
      setInterimTranscript('');
      setLastResult(result);
      setPhase('completed');
      onSessionComplete(result);
    },
    [onSessionComplete, promptIndex, stopHardware],
  );

  const startVisualizer = useCallback((analyser: AnalyserNode) => {
    const bufferLength = analyser.fftSize;
    const dataArray = new Uint8Array(bufferLength);

    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      analyser.getByteTimeDomainData(dataArray);
      const { width, height } = canvas;

      ctx.clearRect(0, 0, width, height);

      // Compute RMS amplitude for accessible audio level meter
      let sumSquares = 0;
      for (let i = 0; i < bufferLength; i++) {
        const normalized = (dataArray[i] - 128) / 128;
        sumSquares += normalized * normalized;
      }
      const rms = Math.sqrt(sumSquares / bufferLength);
      setAudioLevel(Math.min(100, Math.round(rms * 280)));

      // Draw live waveform
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#34d399';
      ctx.beginPath();

      const sliceWidth = width / bufferLength;
      let x = 0;
      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = (v * height) / 2;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        x += sliceWidth;
      }
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      rafRef.current = window.requestAnimationFrame(render);
    };

    rafRef.current = window.requestAnimationFrame(render);
  }, []);

  const startTimerLoop = useCallback(
    (fallbackFlag: boolean) => {
      startedAtRef.current = Date.now();
      setSecondsLeft(TARGET_DURATION_SEC);

      timerRef.current = window.setInterval(() => {
        const elapsed = Math.floor((Date.now() - startedAtRef.current) / 1000);
        const remaining = Math.max(0, TARGET_DURATION_SEC - elapsed);
        setSecondsLeft(remaining);
        if (remaining <= 0) {
          finalizeSession(fallbackFlag);
        }
      }, 250);
    },
    [finalizeSession],
  );

  const startSession = useCallback(
    async (requestedMode?: BoothMode) => {
      stopHardware();
      finalTranscriptRef.current = '';
      interimTranscriptRef.current = '';
      setTranscript('');
      setInterimTranscript('');
      setLastResult(null);

      const targetMode = requestedMode ?? mode;

      if (targetMode === 'fallback' || !micSupported) {
        setMode('fallback');
        modeRef.current = 'fallback';
        setPhase('recording');
        phaseRef.current = 'recording';
        if (!micSupported) {
          setStatusNotice(
            'Microphone API unavailable in this browser. Running Timed Practice + Self-Evaluation mode (no fake scores generated).',
          );
        }
        startTimerLoop(true);
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const AudioCtx = getAudioContextCtor();
        if (!AudioCtx) {
          throw new Error('AudioContext unsupported');
        }

        const audioCtx = new AudioCtx();
        const source = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 1024;
        source.connect(analyser);

        streamRef.current = stream;
        audioCtxRef.current = audioCtx;
        setMode('mic');
        modeRef.current = 'mic';
        setPhase('recording');
        phaseRef.current = 'recording';
        setStatusNotice(
          speechSupported
            ? null
            : 'Live waveform active. Browser does not expose SpeechRecognition—add optional notes after finishing to calculate WPM.',
        );

        startVisualizer(analyser);

        const SpeechCtor = getSpeechRecognitionCtor();
        if (SpeechCtor) {
          try {
            const recognition = new SpeechCtor();
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.lang = 'en-US';
            recognition.onresult = (event) => {
              let finals = '';
              let interims = '';
              for (let i = 0; i < event.results.length; i++) {
                const res = event.results[i];
                const chunk = res[0]?.transcript ?? '';
                if (res.isFinal) finals += `${chunk} `;
                else interims += `${chunk} `;
              }
              finalTranscriptRef.current = finals.trim();
              interimTranscriptRef.current = interims.trim();
              setTranscript(finalTranscriptRef.current);
              setInterimTranscript(interimTranscriptRef.current);
            };
            recognition.onerror = () => {
              setStatusNotice(
                'Speech transcription encountered a browser error; live audio waveform continues. You can log notes after the timer.',
              );
            };
            recognition.start();
            recognitionRef.current = recognition;
          } catch {
            // Continue with waveform if speech recognition fails to start
          }
        }

        startTimerLoop(false);
      } catch {
        // Honest fallback when mic permission is denied or device is missing
        setMode('fallback');
        modeRef.current = 'fallback';
        setPhase('recording');
        phaseRef.current = 'recording';
        setStatusNotice(
          'Microphone permission declined or hardware unavailable. Switched cleanly to Timed Practice + Self-Evaluation mode—no simulated audio scores are generated.',
        );
        startTimerLoop(true);
      }
    },
    [micSupported, mode, speechSupported, startTimerLoop, startVisualizer, stopHardware],
  );

  const stopSessionEarly = useCallback(() => {
    finalizeSession();
  }, [finalizeSession]);

  const resetBooth = useCallback(() => {
    stopHardware();
    finalTranscriptRef.current = '';
    interimTranscriptRef.current = '';
    setTranscript('');
    setInterimTranscript('');
    setLastResult(null);
    setSecondsLeft(TARGET_DURATION_SEC);
    setPhase('idle');
    phaseRef.current = 'idle';
  }, [stopHardware]);

  const shufflePrompt = useCallback(() => {
    setPromptIndex((prev) => (prev + 1) % SPEAKER_PROMPTS.length);
  }, []);

  const switchMode = useCallback(
    (nextMode: BoothMode) => {
      if (phase === 'recording') return;
      if (nextMode === 'mic' && !micSupported) {
        setStatusNotice(
          'Microphone access is not supported in this browser. Timed Practice mode remains active.',
        );
        return;
      }
      setMode(nextMode);
      setStatusNotice(
        nextMode === 'fallback'
          ? 'Timed Practice mode selected: 30s guided countdown + honest Self-Evaluation Checklist.'
          : speechSupported
            ? null
            : 'Microphone waveform ready. Live speech-to-text is unavailable in this browser.',
      );
    },
    [micSupported, phase, speechSupported],
  );

  return {
    prompt: SPEAKER_PROMPTS[promptIndex] ?? SPEAKER_PROMPTS[0],
    promptIndex,
    totalPrompts: SPEAKER_PROMPTS.length,
    phase,
    mode,
    micSupported,
    speechSupported,
    secondsLeft,
    targetDuration: TARGET_DURATION_SEC,
    transcript,
    interimTranscript,
    statusNotice,
    lastResult,
    audioLevel,
    canvasRef,
    startSession,
    stopSessionEarly,
    resetBooth,
    shufflePrompt,
    switchMode,
  };
}
