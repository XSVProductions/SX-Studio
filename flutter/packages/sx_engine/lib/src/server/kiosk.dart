import 'dart:convert';
import 'dart:io';
import 'dart:math';

import 'package:path/path.dart' as p;
import 'package:shelf/shelf.dart';

import '../show/text_files.dart';
import 'phone.dart';

// THE KIOSK: a tablet that is not paired opens `/kiosk?k=<kiosk key>` on the
// phone port and gets a page of big moment buttons, nothing else. The kiosk
// key is not the phones' key: it reaches only [kioskPaths], and only while
// phone access is on. "New kiosk link" makes a new key. New in SX Studio.

/// The calls a kiosk key reaches.
const kioskPaths = {'/api/kiosk/view', '/api/kiosk/press'};

/// The kiosk page's path on the phone port.
const kioskPagePath = 'kiosk';

/// The header and cookie a kiosk page sends its key in.
const kioskHeader = 'x-sx-kiosk', kioskCookie = 'sxk_k';

class KioskAccess {
  KioskAccess(this.dir, {Random? random}) : _rnd = random ?? Random.secure() {
    try {
      final j = jsonDecode(readText(file));
      if (j is Map && j['key'] is String) key = j['key'] as String;
    } on Object {
      key = '';
    }
    if (key.length < 32) renew();
  }

  /// The settings folder.
  final String dir;
  final Random _rnd;
  String key = '';

  String get file => p.join(dir, 'kiosk.json');

  /// A new key: every kiosk link given out so far stops working.
  void renew() {
    key = newPhoneKey(_rnd);
    Directory(dir).createSync(recursive: true);
    writeTextSafely(file, jsonEncode({'key': key}), bom: false);
  }

  /// The key in the request: `?k=`, the header or the cookie.
  String _sent(Request req) {
    final q = req.url.queryParameters['k'] ?? '';
    if (q.isNotEmpty) return q;
    final h = req.headers[kioskHeader] ?? '';
    return h.isNotEmpty ? h : requestCookie(req, kioskCookie);
  }

  /// The request carries the kiosk key.
  bool holds(Request req) => sameSecret(_sent(req), key);

  /// A kiosk call let through without the phones' key: a kiosk path with the kiosk key.
  bool allows(Request req, String path) => kioskPaths.contains(path) && holds(req);

  Map<String, String> get cookieHeader => {'set-cookie': '$kioskCookie=$key; Max-Age=315360000; Path=/; HttpOnly; SameSite=Lax'};
}

/// The kiosk page: plain HTML, works on an old tablet, no web app needed.
/// Asks the engine what to show every two seconds.
Response kioskPage(KioskAccess kiosk, Request req) {
  if (!kiosk.holds(req)) {
    return Response(403, body: _shell('<p class="msg">This kiosk link is old. Ask for a new one from SX Studio on the laptop.</p>', ''), headers: _html);
  }
  return Response.ok(
    _shell('<div id="now" class="now"></div><div id="pads" class="pads"></div><p id="msg" class="msg"></p>', _script),
    headers: {..._html, ...kiosk.cookieHeader},
  );
}

const _html = {'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store'};

String _shell(String body, String script) =>
    '''<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no">
<title>SX Studio kiosk</title><style>
html,body{margin:0;height:100%;background:#0d0f12;color:#e8eaed;font-family:-apple-system,Segoe UI,Roboto,sans-serif}
body{display:flex;flex-direction:column;padding:16px;box-sizing:border-box;gap:12px}
.now{font-size:20px;opacity:.8;min-height:28px}
.pads{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:12px}
button{border:2px solid #2b3038;border-radius:18px;background:#181b20;color:#e8eaed;font-size:28px;font-weight:600;padding:12px}
button.on{border-color:#c6ff3d;background:#26301a}
button.next{grid-column:1/-1;background:#1d2a38;border-color:#3d7bc6}
button:active{transform:scale(.98)}
.msg{color:#ffb347;font-size:18px;min-height:24px;margin:0}
</style></head><body>$body$script</body></html>''';

const _script = '''<script>
var busy=false;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function call(path,body){return fetch(path,{method:body?'POST':'GET',credentials:'same-origin',headers:{'content-type':'application/json'},body:body?JSON.stringify(body):undefined}).then(function(r){return r.json();});}
function show(v){
 if(!v||v.ok===false){document.getElementById('msg').textContent=(v&&v.error)||'The laptop is not answering.';return;}
 document.getElementById('msg').textContent='';
 document.getElementById('now').textContent=v.now?('Now: '+v.now):'The night has not started';
 var pads=document.getElementById('pads');pads.innerHTML='';
 (v.buttons||[]).forEach(function(b){var e=el('button',b.on?'on':'',b.name);e.onclick=function(){press({id:b.id});};pads.appendChild(e);});
 if(v.showNext&&v.next){var n=el('button','next','Next: '+v.next);n.onclick=function(){press({next:true});};pads.appendChild(n);}
 if(!pads.children.length)document.getElementById('msg').textContent='No kiosk buttons yet. Pick them in SX Studio on the laptop.';
}
function load(){if(busy)return;call('/api/kiosk/view').then(show,function(){show(null);});}
function press(b){busy=true;call('/api/kiosk/press',b).then(function(v){busy=false;show(v);},function(){busy=false;show(null);});}
load();setInterval(load,2000);
</script>''';
