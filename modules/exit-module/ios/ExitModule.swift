import ExpoModulesCore

public class ExitModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ExitModule")

    Function("closeApp") { () -> Void in 
      exit(0);
    }
  }
}
