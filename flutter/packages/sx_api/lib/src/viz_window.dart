import 'client.dart';

/// The 3D View's laptop-only calls.
extension VizWindowApi on SxClient {
  /// Opens the 3D page in a window of its own on the laptop, at quality
  /// [tier] (`auto`, `lite`, `balanced` or `ultra`). Laptop only.
  Future<ToolResult> vizWindow(String tier) => run('/api/viz/window', {'tier': tier});
}
