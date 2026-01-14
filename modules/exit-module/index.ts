import ExitModule from './src/ExitModule';
export * from './src/ExitModule.types';

export function closeApp(): void {
   return ExitModule.closeApp();
} 

