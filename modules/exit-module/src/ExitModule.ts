import { NativeModule, requireNativeModule } from 'expo';

import { ExitModuleEvents } from './ExitModule.types';

declare class ExitModule extends NativeModule<ExitModuleEvents> {
  closeApp: () => void;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<ExitModule>('ExitModule');
