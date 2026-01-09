var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_LapakGIS_Batas_Kecamatan_2024_2 = new ol.format.GeoJSON();
var features_LapakGIS_Batas_Kecamatan_2024_2 = format_LapakGIS_Batas_Kecamatan_2024_2.readFeatures(json_LapakGIS_Batas_Kecamatan_2024_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LapakGIS_Batas_Kecamatan_2024_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LapakGIS_Batas_Kecamatan_2024_2.addFeatures(features_LapakGIS_Batas_Kecamatan_2024_2);
var lyr_LapakGIS_Batas_Kecamatan_2024_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LapakGIS_Batas_Kecamatan_2024_2, 
                style: style_LapakGIS_Batas_Kecamatan_2024_2,
                popuplayertitle: 'LapakGIS_Batas_Kecamatan_2024',
                interactive: true,
    title: 'LapakGIS_Batas_Kecamatan_2024<br />\
    <img src="styles/legend/LapakGIS_Batas_Kecamatan_2024_2_0.png" />  35 - 46 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kecamatan_2024_2_1.png" />  46 - 57 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kecamatan_2024_2_2.png" />  57 - 67 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kecamatan_2024_2_3.png" />  67 - 78 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kecamatan_2024_2_4.png" />  78 - 89 <br />' });
var format_Kuliah_3 = new ol.format.GeoJSON();
var features_Kuliah_3 = format_Kuliah_3.readFeatures(json_Kuliah_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kuliah_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kuliah_3.addFeatures(features_Kuliah_3);
var lyr_Kuliah_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kuliah_3, 
                style: style_Kuliah_3,
                popuplayertitle: 'Kuliah',
                interactive: true,
                title: '<img src="styles/legend/Kuliah_3.png" /> Kuliah'
            });
var format_Short_4 = new ol.format.GeoJSON();
var features_Short_4 = format_Short_4.readFeatures(json_Short_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Short_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Short_4.addFeatures(features_Short_4);
var lyr_Short_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Short_4, 
                style: style_Short_4,
                popuplayertitle: 'Short',
                interactive: true,
                title: '<img src="styles/legend/Short_4.png" /> Short'
            });
var format_Fast_5 = new ol.format.GeoJSON();
var features_Fast_5 = format_Fast_5.readFeatures(json_Fast_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fast_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fast_5.addFeatures(features_Fast_5);
var lyr_Fast_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fast_5, 
                style: style_Fast_5,
                popuplayertitle: 'Fast',
                interactive: true,
                title: '<img src="styles/legend/Fast_5.png" /> Fast'
            });
var format_Warga_perkecamatan_6 = new ol.format.GeoJSON();
var features_Warga_perkecamatan_6 = format_Warga_perkecamatan_6.readFeatures(json_Warga_perkecamatan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Warga_perkecamatan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Warga_perkecamatan_6.addFeatures(features_Warga_perkecamatan_6);
var lyr_Warga_perkecamatan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Warga_perkecamatan_6, 
                style: style_Warga_perkecamatan_6,
                popuplayertitle: 'Warga_perkecamatan',
                interactive: true,
                title: '<img src="styles/legend/Warga_perkecamatan_6.png" /> Warga_perkecamatan'
            });

lyr_OSMStandard_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_LapakGIS_Batas_Kecamatan_2024_2.setVisible(true);lyr_Kuliah_3.setVisible(true);lyr_Short_4.setVisible(true);lyr_Fast_5.setVisible(true);lyr_Warga_perkecamatan_6.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_OSMStandard_1,lyr_LapakGIS_Batas_Kecamatan_2024_2,lyr_Kuliah_3,lyr_Short_4,lyr_Fast_5,lyr_Warga_perkecamatan_6];
lyr_LapakGIS_Batas_Kecamatan_2024_2.set('fieldAliases', {'Kecamatan': 'Kecamatan', 'Kabupaten': 'Kabupaten', 'Provinsi': 'Provinsi', 'TK': 'TK', 'SD': 'SD', 'SMP': 'SMP', 'SMK': 'SMK', 'SMA': 'SMA', 'MA': 'MA', 'ptinggi': 'ptinggi', });
lyr_Kuliah_3.set('fieldAliases', {'id': 'id', });
lyr_Short_4.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_Fast_5.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_Warga_perkecamatan_6.set('fieldAliases', {'id': 'id', });
lyr_LapakGIS_Batas_Kecamatan_2024_2.set('fieldImages', {'Kecamatan': 'TextEdit', 'Kabupaten': 'TextEdit', 'Provinsi': 'TextEdit', 'TK': 'TextEdit', 'SD': 'TextEdit', 'SMP': 'TextEdit', 'SMK': 'TextEdit', 'SMA': 'TextEdit', 'MA': 'TextEdit', 'ptinggi': 'TextEdit', });
lyr_Kuliah_3.set('fieldImages', {'id': 'TextEdit', });
lyr_Short_4.set('fieldImages', {'DIST_KM': 'TextEdit', 'DURATION_H': 'TextEdit', 'PROFILE': 'TextEdit', 'PREF': 'TextEdit', 'OPTIONS': 'TextEdit', 'FROM_ID': 'TextEdit', 'TO_ID': 'TextEdit', });
lyr_Fast_5.set('fieldImages', {'DIST_KM': 'TextEdit', 'DURATION_H': 'TextEdit', 'PROFILE': 'TextEdit', 'PREF': 'TextEdit', 'OPTIONS': 'TextEdit', 'FROM_ID': 'TextEdit', 'TO_ID': 'TextEdit', });
lyr_Warga_perkecamatan_6.set('fieldImages', {'id': 'TextEdit', });
lyr_LapakGIS_Batas_Kecamatan_2024_2.set('fieldLabels', {'Kecamatan': 'no label', 'Kabupaten': 'no label', 'Provinsi': 'no label', 'TK': 'inline label - visible with data', 'SD': 'inline label - visible with data', 'SMP': 'inline label - visible with data', 'SMK': 'inline label - visible with data', 'SMA': 'inline label - visible with data', 'MA': 'inline label - visible with data', 'ptinggi': 'inline label - visible with data', });
lyr_Kuliah_3.set('fieldLabels', {'id': 'inline label - visible with data', });
lyr_Short_4.set('fieldLabels', {'DIST_KM': 'no label', 'DURATION_H': 'no label', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_Fast_5.set('fieldLabels', {'DIST_KM': 'no label', 'DURATION_H': 'no label', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'FROM_ID': 'no label', 'TO_ID': 'no label', });
lyr_Warga_perkecamatan_6.set('fieldLabels', {'id': 'no label', });
lyr_Warga_perkecamatan_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});