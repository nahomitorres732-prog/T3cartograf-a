var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_provincia_ayacucho_1 = new ol.format.GeoJSON();
var features_provincia_ayacucho_1 = format_provincia_ayacucho_1.readFeatures(json_provincia_ayacucho_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_provincia_ayacucho_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_provincia_ayacucho_1.addFeatures(features_provincia_ayacucho_1);
var lyr_provincia_ayacucho_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_provincia_ayacucho_1, 
                style: style_provincia_ayacucho_1,
                popuplayertitle: 'provincia_ayacucho',
                interactive: true,
    title: 'provincia_ayacucho<br />\
    <img src="styles/legend/provincia_ayacucho_1_0.png" /> CANGALLO<br />\
    <img src="styles/legend/provincia_ayacucho_1_1.png" /> HUAMANGA<br />\
    <img src="styles/legend/provincia_ayacucho_1_2.png" /> HUANCA SANCOS<br />\
    <img src="styles/legend/provincia_ayacucho_1_3.png" /> HUANTA<br />\
    <img src="styles/legend/provincia_ayacucho_1_4.png" /> LA MAR<br />\
    <img src="styles/legend/provincia_ayacucho_1_5.png" /> LUCANAS<br />\
    <img src="styles/legend/provincia_ayacucho_1_6.png" /> PARINACOCHAS<br />\
    <img src="styles/legend/provincia_ayacucho_1_7.png" /> PAUCAR DEL SARA SARA<br />\
    <img src="styles/legend/provincia_ayacucho_1_8.png" /> SUCRE<br />\
    <img src="styles/legend/provincia_ayacucho_1_9.png" /> VICTOR FAFARDO<br />\
    <img src="styles/legend/provincia_ayacucho_1_10.png" /> VICTOR FAJARDO<br />\
    <img src="styles/legend/provincia_ayacucho_1_11.png" /> VILCAS HUAMAN<br />' });
var format_rios_quebradas_2 = new ol.format.GeoJSON();
var features_rios_quebradas_2 = format_rios_quebradas_2.readFeatures(json_rios_quebradas_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rios_quebradas_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rios_quebradas_2.addFeatures(features_rios_quebradas_2);
var lyr_rios_quebradas_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rios_quebradas_2, 
                style: style_rios_quebradas_2,
                popuplayertitle: 'rios_quebradas',
                interactive: true,
    title: 'rios_quebradas<br />\
    <img src="styles/legend/rios_quebradas_2_0.png" /> Río Principal<br />\
    <img src="styles/legend/rios_quebradas_2_1.png" /> Río Secundario<br />' });
var format_iiee_ayacucho_3 = new ol.format.GeoJSON();
var features_iiee_ayacucho_3 = format_iiee_ayacucho_3.readFeatures(json_iiee_ayacucho_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_iiee_ayacucho_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_iiee_ayacucho_3.addFeatures(features_iiee_ayacucho_3);
var lyr_iiee_ayacucho_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_iiee_ayacucho_3, 
                style: style_iiee_ayacucho_3,
                popuplayertitle: 'iiee_ayacucho',
                interactive: true,
    title: 'iiee_ayacucho<br />\
    <img src="styles/legend/iiee_ayacucho_3_0.png" /> Básica Alternativa - Avanzado<br />\
    <img src="styles/legend/iiee_ayacucho_3_1.png" /> Básica Alternativa - Inicial e Intermedio<br />\
    <img src="styles/legend/iiee_ayacucho_3_2.png" /> Básica Especial - Inicial<br />\
    <img src="styles/legend/iiee_ayacucho_3_3.png" /> Básica Especial - Primaria<br />\
    <img src="styles/legend/iiee_ayacucho_3_4.png" /> Básica Especial - PRITE<br />\
    <img src="styles/legend/iiee_ayacucho_3_5.png" /> Escuela Superior Pedagógica<br />\
    <img src="styles/legend/iiee_ayacucho_3_6.png" /> Escuela Superior Tecnológica<br />\
    <img src="styles/legend/iiee_ayacucho_3_7.png" /> Inicial - Cuna<br />\
    <img src="styles/legend/iiee_ayacucho_3_8.png" /> Inicial - Cuna Jardín<br />\
    <img src="styles/legend/iiee_ayacucho_3_9.png" /> Inicial - Jardín<br />\
    <img src="styles/legend/iiee_ayacucho_3_10.png" /> Inicial No Escolarizado<br />\
    <img src="styles/legend/iiee_ayacucho_3_11.png" /> Instancia de Apoyo<br />\
    <img src="styles/legend/iiee_ayacucho_3_12.png" /> Primaria<br />\
    <img src="styles/legend/iiee_ayacucho_3_13.png" /> Secundaria<br />\
    <img src="styles/legend/iiee_ayacucho_3_14.png" /> Superior Formación Artística<br />\
    <img src="styles/legend/iiee_ayacucho_3_15.png" /> Superior Pedagógica<br />\
    <img src="styles/legend/iiee_ayacucho_3_16.png" /> Superior Tecnológica<br />\
    <img src="styles/legend/iiee_ayacucho_3_17.png" /> Técnico Productiva - CETPRO<br />' });
var format_rvd_eje_4 = new ol.format.GeoJSON();
var features_rvd_eje_4 = format_rvd_eje_4.readFeatures(json_rvd_eje_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rvd_eje_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rvd_eje_4.addFeatures(features_rvd_eje_4);
var lyr_rvd_eje_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rvd_eje_4, 
                style: style_rvd_eje_4,
                popuplayertitle: 'rvd_eje',
                interactive: true,
    title: 'rvd_eje<br />\
    <img src="styles/legend/rvd_eje_4_0.png" /> Afirmado<br />\
    <img src="styles/legend/rvd_eje_4_1.png" /> Pavimento Asfaltico<br />\
    <img src="styles/legend/rvd_eje_4_2.png" /> Pavimento de Concreto<br />\
    <img src="styles/legend/rvd_eje_4_3.png" /> Proyectado<br />\
    <img src="styles/legend/rvd_eje_4_4.png" /> Sin Afirmar<br />\
    <img src="styles/legend/rvd_eje_4_5.png" /> Trocha Carrozable<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_provincia_ayacucho_1.setVisible(true);lyr_rios_quebradas_2.setVisible(true);lyr_iiee_ayacucho_3.setVisible(true);lyr_rvd_eje_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_provincia_ayacucho_1,lyr_rios_quebradas_2,lyr_iiee_ayacucho_3,lyr_rvd_eje_4];
lyr_provincia_ayacucho_1.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'nombre de provincia', 'FIRST_NOMB': 'nombre de departamente', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'hiper_texto': 'informqación de la provincia', 'hiper_imagen': 'ubicación de provincia', 'hiper_video': 'video informátivo', });
lyr_rios_quebradas_2.set('fieldAliases', {'fid': 'fid', 'Rasgo_Prin': 'ríos', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'nombre de ríos', 'Longitud': 'Longitud', });
lyr_iiee_ayacucho_3.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'nivel', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_rvd_eje_4.set('fieldAliases', {'fid': 'fid', 'RODADURA': 'vías', 'COD_DS11': 'nombre vías', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_provincia_ayacucho_1.set('fieldImages', {'fid': 'Hidden', 'COUNT': 'Hidden', 'FIRST_IDPR': 'Hidden', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'Hidden', 'LAST_LEY': 'Hidden', 'FIRST_FECH': 'Hidden', 'LAST_FECHA': 'Hidden', 'MIN_SHAPE_': 'Hidden', 'ha': 'Hidden', 'hiper_texto': 'TextEdit', 'hiper_imagen': 'TextEdit', 'hiper_video': 'TextEdit', });
lyr_rios_quebradas_2.set('fieldImages', {'fid': 'Hidden', 'Rasgo_Prin': 'TextEdit', 'Rasgo_Secu': 'Hidden', 'Nombre': 'TextEdit', 'Longitud': 'Hidden', });
lyr_iiee_ayacucho_3.set('fieldImages', {'fid': 'Hidden', 'Código Modular': 'Hidden', 'Anexo': 'Hidden', 'Nombre de SS.EE.': 'Hidden', 'Ubigeo': 'Hidden', 'Departamento': 'Hidden', 'Provincia': 'Hidden', 'Distrito': 'Hidden', 'Código DRE/UGEL': 'Hidden', 'DRE / UGEL': 'Hidden', 'Centro Poblado': 'Hidden', 'Código Centro Poblado': 'Hidden', 'Código Local': 'Hidden', 'Dirección': 'Hidden', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'Hidden', 'Altitud': 'Hidden', 'Fuente de coordenadas': 'Hidden', });
lyr_rvd_eje_4.set('fieldImages', {'fid': 'Hidden', 'RODADURA': 'TextEdit', 'COD_DS11': 'TextEdit', 'COD_DS12': 'Hidden', 'TRAY_DS12': 'Hidden', 'TRAY_DS11': 'Hidden', 'UBIGEO': 'Hidden', 'DEP': 'Hidden', 'PROV': 'Hidden', 'COD_DEP': 'Hidden', 'COD_PROV': 'Hidden', 'LONG_KM': 'Hidden', 'OBS': 'Hidden', 'SENTIDO': 'Hidden', 'BASE': 'Hidden', 'DATA': 'Hidden', 'FECHA_ACTU': 'Hidden', 'FUENTE': 'Hidden', 'COD_RODADU': 'Hidden', 'NOMBDIST': 'Hidden', 'CAPITAL': 'Hidden', });
lyr_provincia_ayacucho_1.set('fieldLabels', {'NOMBPROV': 'inline label - always visible', 'FIRST_NOMB': 'inline label - always visible', 'hiper_texto': 'inline label - always visible', 'hiper_imagen': 'inline label - always visible', 'hiper_video': 'inline label - always visible', });
lyr_rios_quebradas_2.set('fieldLabels', {'Rasgo_Prin': 'inline label - always visible', 'Nombre': 'inline label - always visible', });
lyr_iiee_ayacucho_3.set('fieldLabels', {'Nivel / Modalidad': 'inline label - always visible', });
lyr_rvd_eje_4.set('fieldLabels', {'RODADURA': 'inline label - always visible', 'COD_DS11': 'inline label - always visible', });
lyr_rvd_eje_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});