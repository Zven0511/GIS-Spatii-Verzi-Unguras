ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3844").setExtent([422362.776735, 616985.475032, 438861.108129, 627262.243583]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleMaps_1 = new ol.layer.Tile({
            'title': 'Google Maps',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=r&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatelliteHybrid_2 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_LimiteIntravilan_3 = new ol.format.GeoJSON();
var features_LimiteIntravilan_3 = format_LimiteIntravilan_3.readFeatures(json_LimiteIntravilan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_LimiteIntravilan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteIntravilan_3.addFeatures(features_LimiteIntravilan_3);
var lyr_LimiteIntravilan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteIntravilan_3, 
                style: style_LimiteIntravilan_3,
                popuplayertitle: 'Limite Intravilan',
                interactive: true,
                title: '<img src="styles/legend/LimiteIntravilan_3.png" /> Limite Intravilan'
            });
var format_SpatiiVerziSpecializate_4 = new ol.format.GeoJSON();
var features_SpatiiVerziSpecializate_4 = format_SpatiiVerziSpecializate_4.readFeatures(json_SpatiiVerziSpecializate_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_SpatiiVerziSpecializate_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SpatiiVerziSpecializate_4.addFeatures(features_SpatiiVerziSpecializate_4);
var lyr_SpatiiVerziSpecializate_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SpatiiVerziSpecializate_4, 
                style: style_SpatiiVerziSpecializate_4,
                popuplayertitle: 'Spatii Verzi Specializate',
                interactive: true,
                title: '<img src="styles/legend/SpatiiVerziSpecializate_4.png" /> Spatii Verzi Specializate'
            });
var format_SVAliniamentInfrastructura_5 = new ol.format.GeoJSON();
var features_SVAliniamentInfrastructura_5 = format_SVAliniamentInfrastructura_5.readFeatures(json_SVAliniamentInfrastructura_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_SVAliniamentInfrastructura_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SVAliniamentInfrastructura_5.addFeatures(features_SVAliniamentInfrastructura_5);
var lyr_SVAliniamentInfrastructura_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SVAliniamentInfrastructura_5, 
                style: style_SVAliniamentInfrastructura_5,
                popuplayertitle: 'SV-Aliniament Infrastructura',
                interactive: true,
                title: '<img src="styles/legend/SVAliniamentInfrastructura_5.png" /> SV-Aliniament Infrastructura'
            });
var format_CopaciUATUnguras_6 = new ol.format.GeoJSON();
var features_CopaciUATUnguras_6 = format_CopaciUATUnguras_6.readFeatures(json_CopaciUATUnguras_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_CopaciUATUnguras_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CopaciUATUnguras_6.addFeatures(features_CopaciUATUnguras_6);
var lyr_CopaciUATUnguras_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CopaciUATUnguras_6, 
                style: style_CopaciUATUnguras_6,
                popuplayertitle: 'Copaci UAT Unguras',
                interactive: true,
                title: '<img src="styles/legend/CopaciUATUnguras_6.png" /> Copaci UAT Unguras'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_GoogleMaps_1.setVisible(true);lyr_GoogleSatelliteHybrid_2.setVisible(true);lyr_LimiteIntravilan_3.setVisible(true);lyr_SpatiiVerziSpecializate_4.setVisible(true);lyr_SVAliniamentInfrastructura_5.setVisible(true);lyr_CopaciUATUnguras_6.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleMaps_1,lyr_GoogleSatelliteHybrid_2,lyr_LimiteIntravilan_3,lyr_SpatiiVerziSpecializate_4,lyr_SVAliniamentInfrastructura_5,lyr_CopaciUATUnguras_6];
lyr_LimiteIntravilan_3.set('fieldAliases', {'fid': 'fid', 'Localitate': 'Localitate', 'Layer': 'Layer', 'Supr.[ha]': 'Supr.[ha]', });
lyr_SpatiiVerziSpecializate_4.set('fieldAliases', {'fid': 'fid', 'Localitate': 'Localitate', 'Layer': 'Layer', 'Supr.[mp]': 'Supr.[mp]', });
lyr_SVAliniamentInfrastructura_5.set('fieldAliases', {'fid': 'fid', 'Localitate': 'Localitate', 'Layer': 'Layer', 'Supr.[mp]': 'Supr.[mp]', });
lyr_CopaciUATUnguras_6.set('fieldAliases', {'Nr. ID': 'Nr. ID', 'Specie': 'Specie', 'Diam.[cm]': 'Diam.[cm]', 'Inaltim[m]': 'Inaltim[m]', 'Stare': 'Stare', 'X [m]': 'X [m]', 'Y [m]': 'Y [m]', 'Z [m]': 'Z [m]', });
lyr_LimiteIntravilan_3.set('fieldImages', {'fid': 'TextEdit', 'Localitate': 'TextEdit', 'Layer': 'TextEdit', 'Supr.[ha]': 'TextEdit', });
lyr_SpatiiVerziSpecializate_4.set('fieldImages', {'fid': 'TextEdit', 'Localitate': 'TextEdit', 'Layer': 'TextEdit', 'Supr.[mp]': 'TextEdit', });
lyr_SVAliniamentInfrastructura_5.set('fieldImages', {'fid': 'TextEdit', 'Localitate': 'TextEdit', 'Layer': 'TextEdit', 'Supr.[mp]': 'TextEdit', });
lyr_CopaciUATUnguras_6.set('fieldImages', {'Nr. ID': 'TextEdit', 'Specie': 'TextEdit', 'Diam.[cm]': 'TextEdit', 'Inaltim[m]': 'TextEdit', 'Stare': 'TextEdit', 'X [m]': 'TextEdit', 'Y [m]': 'TextEdit', 'Z [m]': 'TextEdit', });
lyr_LimiteIntravilan_3.set('fieldLabels', {'fid': 'inline label - visible with data', 'Localitate': 'inline label - visible with data', 'Layer': 'inline label - visible with data', 'Supr.[ha]': 'inline label - visible with data', });
lyr_SpatiiVerziSpecializate_4.set('fieldLabels', {'fid': 'inline label - visible with data', 'Localitate': 'inline label - visible with data', 'Layer': 'inline label - visible with data', 'Supr.[mp]': 'inline label - visible with data', });
lyr_SVAliniamentInfrastructura_5.set('fieldLabels', {'fid': 'inline label - visible with data', 'Localitate': 'inline label - visible with data', 'Layer': 'inline label - visible with data', 'Supr.[mp]': 'inline label - visible with data', });
lyr_CopaciUATUnguras_6.set('fieldLabels', {'Nr. ID': 'inline label - visible with data', 'Specie': 'inline label - visible with data', 'Diam.[cm]': 'inline label - visible with data', 'Inaltim[m]': 'inline label - visible with data', 'Stare': 'inline label - visible with data', 'X [m]': 'inline label - visible with data', 'Y [m]': 'inline label - visible with data', 'Z [m]': 'inline label - visible with data', });
lyr_CopaciUATUnguras_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});