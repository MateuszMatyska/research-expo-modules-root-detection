package expo.modules.exitmodule

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class ExitModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("ExitModule")

    Function("closeApp") {
      appContext.currentActivity?.finishAffinity()
    }
  }
}
