import { useEffect, useRef } from 'react';

interface AmbientSoundConfig {
  type: 'desert-wind' | 'night-sounds' | 'footsteps' | 'camel-bells';
  volume?: number;
  loop?: boolean;
}

export const useAmbientSounds = () => {
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainsRef = useRef<GainNode[]>([]);

  useEffect(() => {
    // Initialize audio context
    const initAudioContext = () => {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
    };

    document.addEventListener('click', initAudioContext, { once: true });
    return () => {
      document.removeEventListener('click', initAudioContext);
      // Stop all oscillators on cleanup
      oscillatorsRef.current.forEach(osc => {
        try {
          osc.stop();
        } catch (e) {
          // Already stopped
        }
      });
    };
  }, []);

  const playAmbientSound = (config: AmbientSoundConfig) => {
    const ctx = audioContextRef.current;
    if (!ctx) return;

    const now = ctx.currentTime;
    const volume = config.volume ?? 0.2;

    switch (config.type) {
      case 'desert-wind': {
        // صوت رياح صحراوية متعددة الطبقات
        const bufferSize = ctx.sampleRate * 5;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);

        // Generate layered noise
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }

        const noiseNode = ctx.createBufferSource();
        noiseNode.buffer = noiseBuffer;
        noiseNode.loop = config.loop !== false;

        // Multiple filters for realistic wind
        const filter1 = ctx.createBiquadFilter();
        filter1.type = 'lowpass';
        filter1.frequency.value = 1500;

        const filter2 = ctx.createBiquadFilter();
        filter2.type = 'highpass';
        filter2.frequency.value = 200;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(volume, now);

        // Modulate volume for wind gusts
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.5; // Slow modulation
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = volume * 0.3;

        noiseNode.connect(filter1);
        filter1.connect(filter2);
        filter2.connect(gain);
        gain.connect(ctx.destination);

        lfo.connect(lfoGain);
        lfoGain.connect(gain.gain);

        noiseNode.start(now);
        lfo.start(now);

        if (config.loop === false) {
          noiseNode.stop(now + 5);
          lfo.stop(now + 5);
        }
        break;
      }

      case 'night-sounds': {
        // أصوات الليل الصحراوي (حشرات، رياح خفيفة)
        // نقرات الحشرات
        for (let i = 0; i < 3; i++) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.frequency.value = 4000 + Math.random() * 2000;
          gain.gain.setValueAtTime(volume * 0.1, now + i * 0.5);
          gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.5 + 0.1);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now + i * 0.5);
          osc.stop(now + i * 0.5 + 0.1);
        }

        // رياح خفيفة في الخلفية
        const bufferSize = ctx.sampleRate * 3;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }

        const noiseNode = ctx.createBufferSource();
        noiseNode.buffer = noiseBuffer;
        noiseNode.loop = config.loop !== false;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 800;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(volume * 0.3, now);

        noiseNode.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        noiseNode.start(now);
        if (config.loop === false) {
          noiseNode.stop(now + 3);
        }
        break;
      }

      case 'footsteps': {
        // أصوات خطوات على الرمل
        const stepCount = 8;
        for (let step = 0; step < stepCount; step++) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const filter = ctx.createBiquadFilter();

          osc.frequency.setValueAtTime(150 + step * 10, now + step * 0.4);
          osc.frequency.exponentialRampToValueAtTime(80, now + step * 0.4 + 0.15);

          filter.type = 'highpass';
          filter.frequency.value = 100;

          gain.gain.setValueAtTime(volume * 0.4, now + step * 0.4);
          gain.gain.exponentialRampToValueAtTime(0.01, now + step * 0.4 + 0.2);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now + step * 0.4);
          osc.stop(now + step * 0.4 + 0.2);
        }
        break;
      }

      case 'camel-bells': {
        // أصوات أجراس الإبل
        const bellFrequencies = [523.25, 659.25, 783.99]; // C5, E5, G5
        const bellCount = 3;

        for (let bell = 0; bell < bellCount; bell++) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.frequency.value = bellFrequencies[bell];
          gain.gain.setValueAtTime(volume * 0.3, now + bell * 0.2);
          gain.gain.exponentialRampToValueAtTime(0.01, now + bell * 0.2 + 0.5);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now + bell * 0.2);
          osc.stop(now + bell * 0.2 + 0.5);
        }
        break;
      }
    }
  };

  const stopAllSounds = () => {
    oscillatorsRef.current.forEach(osc => {
      try {
        osc.stop();
      } catch (e) {
        // Already stopped
      }
    });
    oscillatorsRef.current = [];
    gainsRef.current = [];
  };

  return { playAmbientSound, stopAllSounds };
};
