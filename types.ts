// Defines the phases of the application launch sequence
export enum AppPhase {
  INITIAL = 'INITIAL',       // Black screen
  LOGO_FADE_IN = 'FADE_IN',  // Logo appears
  LOGO_MOVE = 'MOVE',        // Logo moves up
  LOGIN_READY = 'READY'      // Buttons appear
}

export enum Screen {
  SPLASH_LOGIN = 'SPLASH_LOGIN',
  WELCOME = 'WELCOME',
  GUIDE = 'GUIDE',
  HOME = 'HOME'
}

export interface AnimationConfig {
  delay: number;
  duration: number;
}
export enum NavTab {
  HOME = 'HOME',
  FRIENDS = 'FRIENDS',
  CHAT = 'CHAT',
  PROFILE = 'PROFILE'
}