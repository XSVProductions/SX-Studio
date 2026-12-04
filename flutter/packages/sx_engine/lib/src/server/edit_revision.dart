import 'dart:convert';

import 'package:crypto/crypto.dart';
import 'package:sx_api/sx_api.dart';

import 'api.dart';

/// Fingerprint the saved settings only, excluding transient player state.
String configurationRevision(Object data) => sha256.convert(utf8.encode(jsonEncode(data))).toString();

/// A conditional settings save. Every check and mutation runs synchronously on the engine isolate.
class EditRevision {
  EditRevision(this.current, {required this.otherEditor});

  final Json Function() current;
  final String otherEditor;
  String? _revision, _device;
  DateTime? _at;

  T save<T>(ApiRequest req, T Function() write) {
    final state = current();
    final revision = state.str('revision');
    if (req.body['baseRevision'] != revision) {
      final known = revision == _revision;
      throw EditConflict({
        'ok': false,
        'code': 'edit_conflict',
        'error': 'Changed on another device',
        'serverRevision': revision,
        'updatedBy': known ? _device : otherEditor,
        'updatedAt': known ? _at?.toIso8601String() : null,
        'serverState': state,
      });
    }
    final result = write();
    final saved = current().str('revision');
    if (saved != revision) {
      _revision = saved;
      _device = req.fromPhone ? 'Phone or tablet' : 'Computer';
      _at = DateTime.now().toUtc();
    }
    return result;
  }
}

class EditConflict implements Exception {
  const EditConflict(this.body);
  final Json body;
}
