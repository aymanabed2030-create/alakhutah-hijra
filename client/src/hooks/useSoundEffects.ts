import { useEffect, useRef } from 'react';

interface SoundEffectConfig {
  type: 'success' | 'error' | 'click' | 'desert-wind' | 'footsteps' | 'celebration';
  volume?: number;
}

export const useSoundEffects = () => {
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    // Initialize audio context on first interaction
    const initAudioContext = () => {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
    };

    document.addEventListener('click', initAudioContext, { once: true });
    return () => document.removeEventListener('click', initAudioContext);
  }, []);

  const playSound = (config: SoundEffectConfig) => {
    const ctx = audioContextRef.current;
    if (!ctx) return;

    const now = ctx.currentTime;
    const volume = config.volume ?? 0.3;

    switch (config.type) {
      case 'success': {
        // نغمة نجاح (ثلاث نغمات صاعدة)
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const osc3 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.frequency.value = 523.25; // C5
        osc2.frequency.value = 659.25; // E5
        osc3.frequency.value = 783.99; // G5

        gain.gain.setValueAtTime(volume, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

        osc1.connect(gain);
        osc2.connect(gain);
        osc3.connect(gain);
        gain.connect(ctx.destination);

        osc1.start(now);
        osc1.stop(now + 0.15);
        osc2.start(now + 0.1);
        osc2.stop(now + 0.25);
        osc3.start(now + 0.2);
        osc3.stop(now + 0.5);
        break;
      }

      case 'error': {
        // نغمة خطأ (نغمة منخفضة)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.frequency.value = 200;
        gain.gain.setValueAtTime(volume, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.3);
        break;
      }

      case 'click': {
        // صوت نقر خفيف
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(50, now + 0.1);

        gain.gain.setValueAtTime(volume * 0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

        filter.type = 'highpass';
        filter.frequency.value = 3000;

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.1);
        break;
      }

      case 'desert-wind': {
        // صوت رياح صحراوية (ضوضاء بيضاء مع تصفية)
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }

        const noiseNode = ctx.createBufferSource();
        noiseNode.buffer = noiseBuffer;
        noiseNode.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 2000;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(volume * 0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 2);

        noiseNode.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        noiseNode.start(now);
        noiseNode.stop(now + 2);
        break;
      }

      case 'footsteps': {
        // صوت خطوات
        for (let i = 0; i < 3; i++) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.frequency.setValueAtTime(100 + i * 20, now + i * 0.2);
          osc.frequency.exponentialRampToValueAtTime(60, now + i * 0.2 + 0.1);

          gain.gain.setValueAtTime(volume * 0.3, now + i * 0.2);
          gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.2 + 0.15);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now + i * 0.2);
          osc.stop(now + i * 0.2 + 0.15);
        }
        break;
      }

      case 'celebration': {
        // نغمة احتفالية (نغمات متعددة)
        const frequencies = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6

        frequencies.forEach((freq, index) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.frequency.value = freq;
          gain.gain.setValueAtTime(volume, now + index * 0.1);
          gain.gain.exponentialRampToValueAtTime(0.01, now + index * 0.1 + 0.3);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now + index * 0.1);
          osc.stop(now + index * 0.1 + 0.3);
        });
        break;
      }
    }
  };

  return { playSound };
};
