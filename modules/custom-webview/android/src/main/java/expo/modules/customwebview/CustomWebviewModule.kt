package expo.modules.customwebview

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.net.URL

class CustomWebviewModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("CustomWebview")
    
    View(CustomWebviewView::class) {}
  }
}
