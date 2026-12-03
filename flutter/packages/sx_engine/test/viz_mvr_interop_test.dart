import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:archive/archive.dart';
import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/viz/exchange_archive.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';
import 'package:xml/xml.dart';

void main() {
  test('reads a legacy stored GDTF entry without its advertised descriptor and checks CRC', () {
    const name = 'description.xml';
    final payload = utf8.encode('<GDTF/>');
    final file = ArchiveFile.bytes(name, payload)..compression = CompressionType.none;
    final bytes = ZipEncoder().encodeBytes(Archive()..add(file));
    final zip = ZipDirectory();
    final header = zip.headers(InputMemoryStream(bytes), verify: true).single;
    final data = ByteData.sublistView(bytes);
    for (final offset in [header.localHeaderOffset + 6, zip.centralDirectoryOffset + 8]) {
      data.setUint16(offset, data.getUint16(offset, Endian.little) | 8, Endian.little);
    }
    expect(VizExchangeArchive(bytes).xml(name).name.local, 'GDTF');
    final start = header.localHeaderOffset + 30 + name.length;
    bytes[start] ^= 1;
    expect(() => VizExchangeArchive(bytes), throwsFormatException);
  });

  test('exports imported rigs without unrelated patch rows and keeps original device names and numeric identities', () async {
    final show = Directory.systemTemp.createTempSync('sx_venue_interop_');
    final folder = Directory(p.join(show.path, 'fixtures'))..createSync();
    File(p.join(folder.path, 'spot.txt')).writeAsStringSync('Channel = dimmer\n');
    const patch = '[Fixture1]\naddress = 1\nid = 1\nmodel = spot\nname = Test\nquantity = 1\n';
    final fixtureFile = File(p.join(show.path, 'fixtures.ini'))..writeAsStringSync(patch);
    final engine = Engine(EngineConfig(port: 0, token: 'test', showPath: show.path, dmx: const FakeDmxSpec()));
    await engine.start();
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
    addTearDown(() async {
      client.close();
      await engine.stop();
      show.deleteSync(recursive: true);
    });
    const source = '''
<GeneralSceneDescription verMajor="1" verMinor="5"><Scene><Layers><Layer name="Stage"><ChildList>
  <Fixture name="Left"><GDTFSpec>Maker@Model</GDTFSpec><GDTFMode>Standard</GDTFMode><FixtureID>FX1</FixtureID>
    <FixtureIDNumeric>101</FixtureIDNumeric><Addresses><Address break="1">500</Address><Address break="0">1</Address></Addresses>
  </Fixture>
  <Fixture name="Right"><GDTFSpec>Maker@Model</GDTFSpec><GDTFMode>Standard</GDTFMode><FixtureID>FX2</FixtureID>
    <Addresses><Address>1</Address></Addresses>
  </Fixture>
</ChildList></Layer></Layers></Scene></GeneralSceneDescription>
''';
    final model = ZipEncoder().encodeBytes(Archive()..add(ArchiveFile.bytes('description.xml', utf8.encode('<GDTF/>'))));
    final original = ZipEncoder().encodeBytes(
      Archive()
        ..add(ArchiveFile.bytes('GeneralSceneDescription.xml', utf8.encode(source)))
        ..add(ArchiveFile.bytes('Maker@Model.gdtf', model)),
    );
    final imported = VizVenue.fromJson((await client.importMvr('Vendor.mvr', original)).obj('venue'));
    expect(imported.rigs.single.placements, isEmpty);
    expect(imported.mvrFixtures.map((fixture) => fixture.address), [1, 1]);
    final exported = base64Decode((await client.exportMvr(imported.id)).str('data'));
    final archive = VizExchangeArchive(exported);
    final xml = archive.xml('GeneralSceneDescription.xml');
    expect(xml.getElement('UserData')!.getElement('Data')!.innerText, isEmpty);
    expect(archive.bytes('SXStudioVenue.json'), isNotNull);
    final fixtures = xml.findAllElements('Fixture').toList();
    expect(fixtures.map((x) => x.getElement('FixtureID')!.innerText), ['FX1', 'FX2']);
    expect(fixtures.first.getElement('FixtureIDNumeric')!.innerText, '101');
    expect(fixtures.map((x) => x.getElement('GDTFSpec')!.innerText).toSet(), {'Maker@Model.gdtf'});
    expect(archive.bytes('Maker@Model.gdtf'), model);
    final reopened = VizVenue.fromJson((await client.importMvr('Copy.mvr', exported)).obj('venue'));
    expect(reopened.mvrFixtures.map((f) => f.uuid), imported.mvrFixtures.map((f) => f.uuid));
    expect(reopened.mvrFixtures.first.otherAddresses, {1: 500});
    expect(fixtureFile.readAsStringSync(), patch);
  });
}
