'use client';

// Audio manager for the game
// Assumes audio files exist in public/assets/audio/

const SOUNDS = {
  click: '/assets/audio/click.mp3',
  typewriter: '/assets/audio/typewriter.mp3',
  success: '/assets/audio/success.mp3',
  error: '/assets/audio/error.mp3',
  unlock: '/assets/audio/unlock.mp3',
  paper: '/assets/audio/paper.mp3',
  rain: '/assets/audio/rain-ambient.mp3',
};

class AudioEngine {
  private static instance: AudioEngine;
  private backgroundAudio: HTMLAudioElement | null = null;
  private soundCache: Map<string, HTMLAudioElement> = new Map();
  private enabled: boolean = true; // Could hook into a global settings store later

  private constructor() {
    // Private constructor for singleton
  }

  public static getInstance(): AudioEngine {
    if (!AudioEngine.instance) {
      AudioEngine.instance = new AudioEngine();
    }
    return AudioEngine.instance;
  }

  // Preload UI sounds
  public preload() {
    if (typeof window === 'undefined') return;
    
    Object.entries(SOUNDS).forEach(([key, src]) => {
      const audio = new Audio(src);
      audio.preload = 'auto';
      this.soundCache.set(key, audio);
    });
  }

  public play(soundKey: keyof typeof SOUNDS) {
    if (typeof window === 'undefined' || !this.enabled) return;

    try {
      // Create a new instance for overlapping sounds, except for background
      const audio = new Audio(SOUNDS[soundKey]);
      audio.volume = 0.4;
      
      // Special handling for typewriter to make it quieter
      if (soundKey === 'typewriter') audio.volume = 0.1;
      
      audio.play().catch(e => console.warn('Audio play failed:', e));
    } catch (e) {
      console.warn('Audio error:', e);
    }
  }

  public startBackgroundRain() {
    if (typeof window === 'undefined' || !this.enabled) return;
    
    if (!this.backgroundAudio) {
      this.backgroundAudio = new Audio(SOUNDS.rain);
      this.backgroundAudio.loop = true;
      this.backgroundAudio.volume = 0.15; // Keep rain subtle
    }
    
    this.backgroundAudio.play().catch(e => console.warn('Rain audio failed:', e));
  }

  public stopBackgroundRain() {
    if (this.backgroundAudio) {
      this.backgroundAudio.pause();
    }
  }
}

export const audio = AudioEngine.getInstance();
