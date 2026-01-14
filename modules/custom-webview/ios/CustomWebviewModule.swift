import ExpoModulesCore

public class CustomWebviewModule: Module {
  public func definition() -> ModuleDefinition {
    Name("CustomWebview")
    
    View(CustomWebviewView.self) {}
  }
}
