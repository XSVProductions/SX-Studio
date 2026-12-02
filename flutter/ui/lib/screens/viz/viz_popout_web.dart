import 'dart:js_interop';

@JS('window.open')
external JSAny? _open(String url, String target);

/// A new browser tab with the page. False when the browser blocked it.
Future<bool> openVizWindow(Uri url) async {
  try {
    return _open(url.toString(), '_blank') != null;
  } on Object {
    return false;
  }
}
