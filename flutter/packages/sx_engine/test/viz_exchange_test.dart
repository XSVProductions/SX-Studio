import 'dart:convert';
import 'dart:io';
import 'dart:math' as math;
import 'dart:typed_data';

import 'package:archive/archive.dart';
import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/viz/exchange_archive.dart';
import 'package:sx_engine/src/viz/gdtf.dart';
import 'package:sx_engine/src/viz/mvr_matrix.dart';
import 'package:sx_engine/src/viz/profile.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

const _profile = ['Channel = dimmer', 'Channel = color', 'Channel = prism', 'Channel = zoom'];
const _device = '''
<GDTF DataVersion="1.2"><FixtureType Name="House Test">
<Models><Model Name="Base" Length="0.3" Width="0.4" Height="0.5" File="base"/></Models>
<Geometries><Geometry Name="Root" Model="Base"><Beam Name="Lens" BeamAngle="19" LuminousFlux="4200" PowerConsumption="300"/></Geometry></Geometries>
<PhysicalDescriptions><Properties><Weight Value="12.5"/></Properties></PhysicalDescriptions>
<Wheels>
  <Wheel Name="Colours"><Slot Name="White"/><Slot Name="Red" Color="0.64,0.33,21.26"/></Wheel>
  <Wheel Name="Prism"><Slot Name="Open"/><Slot Name="Linear prism"><Facet/><Facet/><Facet/></Slot></Wheel>
</Wheels>
<DMXModes><DMXMode Name="Standard" Geometry="Root"><DMXChannels>
  <DMXChannel Offset="2"><LogicalChannel Attribute="Color1"><ChannelFunction DMXFrom="0/1" Wheel="Colours">
    <ChannelSet DMXFrom="0/1" WheelSlotIndex="1"/><ChannelSet DMXFrom="120/1" WheelSlotIndex="2"/>
  </ChannelFunction></LogicalChannel></DMXChannel>
  <DMXChannel Offset="3"><LogicalChannel Attribute="Prism1"><ChannelFunction DMXFrom="0/1" Wheel="Prism">
    <ChannelSet DMXFrom="0/1" WheelSlotIndex="1"/><ChannelSet DMXFrom="64/1" WheelSlotIndex="2"/>
  </ChannelFunction></LogicalChannel></DMXChannel>
  <DMXChannel Offset="4"><LogicalChannel Attribute="Zoom"><ChannelFunction DMXFrom="0/1" PhysicalFrom="5" PhysicalTo="45"/></LogicalChannel></DMXChannel>
</DMXChannels></DMXMode></DMXModes>
</FixtureType></GDTF>
''';
const _asset = '{"asset":{"version":"2.0"},"scenes":[{"nodes":[]}],"scene":0}';

Uint8List _zip(Map<String, List<int>> files) {
  final archive = Archive();
  for (final MapEntry(:key, :value) in files.entries) {
    archive.add(ArchiveFile.bytes(key, value));
  }
  return ZipEncoder().encodeBytes(archive);
}

void main() {
  final gdtfBytes = _zip({'description.xml': utf8.encode(_device), 'models/gltf/base.gltf': utf8.encode(_asset)});

  test('decodes the selected mode with photometric and DMX wheel data', () {
    final gdtf = VizGdtf.read(VizExchangeArchive(gdtfBytes), mode: 'Standard');
    expect(gdtf.name, 'House Test');
    expect(gdtf.size, (x: .3, y: .5, z: .4));
    expect(gdtf.watts, 300);
    expect(gdtf.kilograms, 12.5);
    expect(gdtf.beam, 19);
    final profile = VizProfile.parse('test', _profile, gdtf: gdtf);
    expect(profile.minBeam, 5);
    expect(profile.maxBeam, 45);
    final state = profile.decode(Uint8List.fromList([255, 125, 65, 255]), 1, true, VizShutterClock(), 0);
    expect(state.beamDeg, closeTo(45, 1e-3));
    expect(state.wheel1, 1);
    expect(state.prismFacets, 3);
    expect(state.prismLinear, isTrue);
    final open = profile.decode(Uint8List.fromList([255, 0, 0, 0]), 1, true, VizShutterClock(), 0);
    expect(open.prismFacets, 0);
    expect(() => VizGdtf.read(VizExchangeArchive(gdtfBytes), mode: 'Absent'), throwsFormatException);
    expect(() => VizExchangeArchive([1, 2, 3]), throwsFormatException);
  });

  test('MVR matrices preserve proper orientation, scale and metres through nested coordinates', () {
    final group = VizMvrMatrix.read('{1,0,0}{0,1,0}{0,0,1}{1500,-2500,3000}');
    final u = math.sqrt(.5);
    final pose = VizPose((x: 2, y: 1, z: -4), (x: 0, y: u, z: 0, w: u));
    final matrix = VizMvrMatrix.pose(pose, scale: (x: 2, y: 1, z: 3));
    final result = group.compose(VizMvrMatrix.read(matrix.toXml())).decompose();
    expect(result.pose.position, (x: 3.5, y: 4.0, z: -1.5));
    expect(result.pose.rotation.y, closeTo(u, 1e-9));
    expect(result.scale.x, closeTo(2, 1e-9));
    expect(result.scale.z, closeTo(3, 1e-9));
  });

  test('imports GDTF and external MVR, then exports and reopens objects and fixture positions', () async {
    final scratch = Directory.systemTemp.createTempSync('sx_exchange_');
    final show = Directory(p.join(scratch.path, 'show'))..createSync();
    final fixtureFolder = Directory(p.join(show.path, 'fixtures'))..createSync();
    File(p.join(fixtureFolder.path, 'model.txt')).writeAsStringSync(_profile.join('\n'));
    final patch = File(p.join(show.path, 'fixtures.ini'));
    const ini = '[Fixture1]\naddress = 513\nid = 100\nmodel = model\nname = Spot\nquantity = 1\n';
    patch.writeAsStringSync(ini);
    final engine = Engine(EngineConfig(port: 0, token: 'test', showPath: show.path, dmx: const FakeDmxSpec()));
    await engine.start();
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
    addTearDown(() async {
      client.close();
      await engine.stop();
      scratch.deleteSync(recursive: true);
    });
    await expectLater(client.importGdtf('not-in-patch', gdtfBytes), throwsA(isA<ApiException>()));
    final gdtf = await client.importGdtf('model', gdtfBytes);
    expect(gdtf.integer('meshCount'), 1);
    final profile = (await client.vizScene()).obj('scene').list('models', (j) => j).single;
    expect(profile.str('source'), 'gdtf');
    expect(profile.obj('gdtf').number('weightKg'), 12.5);
    expect(profile.number('maxBeamDeg'), 45);

    const thirdParty = '''
<GeneralSceneDescription verMajor="1" verMinor="6" provider="Test" providerVersion="1">
  <Scene><Layers><Layer name="Ground"><ChildList>
    <GroupObject name="Platform"><Matrix>{1,0,0}{0,1,0}{0,0,1}{1000,-2000,0}</Matrix><ChildList>
      <Fixture name="Spot"><Matrix>{1,0,0}{0,1,0}{0,0,1}{0,0,3500}</Matrix><FixtureID>42</FixtureID>
      <GDTFSpec>Original.gdtf</GDTFSpec><GDTFMode>Standard</GDTFMode>
      <Addresses><Address break="0">2.1</Address></Addresses></Fixture>
      <SceneObject name="Table"><Geometries><Geometry3D fileName="Table.gltf"/></Geometries></SceneObject>
    </ChildList></GroupObject>
    <Fixture name="Spare"><FixtureID>200</FixtureID><Addresses><Address break="0">900</Address></Addresses></Fixture>
  </ChildList></Layer></Layers></Scene>
</GeneralSceneDescription>
''';
    final bytes = _zip({'GeneralSceneDescription.xml': utf8.encode(thirdParty), 'Table.gltf': utf8.encode(_asset), 'Original.gdtf': gdtfBytes});
    final imported = await client.importMvr('Grand Hall.mvr', bytes);
    final venue = VizVenue.fromJson(imported.obj('venue'));
    expect(venue.name, 'Grand Hall');
    expect(venue.objects.single.pose.position, (x: 1.0, y: 0.0, z: 2.0));
    expect(venue.objects.single.preserveModelOrigin, isTrue);
    expect(venue.rigs.single.placements.values.single.pose.position, (x: 1.0, y: 3.5, z: 2.0));
    expect(venue.mvrFixtures.where((fixture) => fixture.patchMember == null).single.name, 'Spare');
    expect(imported.strList('warnings').single, contains('1 fixtures'));
    final exported = await client.exportMvr(venue.id);
    final reExport = base64Decode(exported.str('data'));
    final archive = VizExchangeArchive(reExport);
    expect(archive.names.where((name) => name.endsWith('.gdtf')), hasLength(1));
    expect(archive.bytes(archive.names.singleWhere((name) => name.endsWith('.gdtf'))), gdtfBytes);
    final reopened = VizVenue.fromJson((await client.importMvr('Again.mvr', reExport)).obj('venue'));
    expect(reopened.mvrFixtures.map((fixture) => fixture.name), containsAll(['Spot', 'Spare']));
    expect(reopened.rigs.single.placements.values.single.pose.position, venue.rigs.single.placements.values.single.pose.position);
    expect(reopened.objects.single.pose.position, venue.objects.single.pose.position);
    expect(reopened.objects.single.preserveModelOrigin, isTrue);
    expect(patch.readAsStringSync(), ini);
  });
}
