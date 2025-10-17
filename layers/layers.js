var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format___Copy_of_Layer_1_1 = new ol.format.GeoJSON();
var features___Copy_of_Layer_1_1 = format___Copy_of_Layer_1_1.readFeatures(json___Copy_of_Layer_1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource___Copy_of_Layer_1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource___Copy_of_Layer_1_1.addFeatures(features___Copy_of_Layer_1_1);
var lyr___Copy_of_Layer_1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource___Copy_of_Layer_1_1, 
                style: style___Copy_of_Layer_1_1,
                popuplayertitle: 'รวมทุกอย่าง_—_Copy_of_Layer_1',
                interactive: true,
                title: 'รวมทุกอย่าง_—_Copy_of_Layer_1'
            });
var format____2_2 = new ol.format.GeoJSON();
var features____2_2 = format____2_2.readFeatures(json____2_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____2_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____2_2.addFeatures(features____2_2);
var lyr____2_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____2_2, 
                style: style____2_2,
                popuplayertitle: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องใบเตย_#2',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องใบเตย_#2'
            });
var format____3 = new ol.format.GeoJSON();
var features____3 = format____3.readFeatures(json____3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____3.addFeatures(features____3);
var lyr____3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____3, 
                style: style____3,
                popuplayertitle: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องโบ',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องโบ'
            });
var format____4 = new ol.format.GeoJSON();
var features____4 = format____4.readFeatures(json____4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____4.addFeatures(features____4);
var lyr____4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____4, 
                style: style____4,
                popuplayertitle: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องโด',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องโด'
            });
var format____5 = new ol.format.GeoJSON();
var features____5 = format____5.readFeatures(json____5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____5.addFeatures(features____5);
var lyr____5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____5, 
                style: style____5,
                popuplayertitle: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างของไนซ์',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างของไนซ์'
            });
var format____6 = new ol.format.GeoJSON();
var features____6 = format____6.readFeatures(json____6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____6.addFeatures(features____6);
var lyr____6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____6, 
                style: style____6,
                popuplayertitle: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่าง.เอิร์ท',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่าง.เอิร์ท'
            });
var format____7 = new ol.format.GeoJSON();
var features____7 = format____7.readFeatures(json____7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____7.addFeatures(features____7);
var lyr____7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____7, 
                style: style____7,
                popuplayertitle: 'รวมทุกอย่าง_—_เนินชะลอความเร็วหลุมบ่อถนนชำรุด',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เนินชะลอความเร็วหลุมบ่อถนนชำรุด'
            });
var format____8 = new ol.format.GeoJSON();
var features____8 = format____8.readFeatures(json____8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____8.addFeatures(features____8);
var lyr____8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____8, 
                style: style____8,
                popuplayertitle: 'รวมทุกอย่าง_—_จุดทิ้งขยะและถังขยะ',
                interactive: true,
                title: 'รวมทุกอย่าง_—_จุดทิ้งขยะและถังขยะ'
            });
var format___Copy_of_Layer_1_9 = new ol.format.GeoJSON();
var features___Copy_of_Layer_1_9 = format___Copy_of_Layer_1_9.readFeatures(json___Copy_of_Layer_1_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource___Copy_of_Layer_1_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource___Copy_of_Layer_1_9.addFeatures(features___Copy_of_Layer_1_9);
var lyr___Copy_of_Layer_1_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource___Copy_of_Layer_1_9, 
                style: style___Copy_of_Layer_1_9,
                popuplayertitle: 'รวมทุกอย่าง_—_Copy_of_Layer_1',
                interactive: true,
                title: 'รวมทุกอย่าง_—_Copy_of_Layer_1'
            });
var format____2_10 = new ol.format.GeoJSON();
var features____2_10 = format____2_10.readFeatures(json____2_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____2_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____2_10.addFeatures(features____2_10);
var lyr____2_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____2_10, 
                style: style____2_10,
                popuplayertitle: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องใบเตย_#2',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องใบเตย_#2'
            });
var format____11 = new ol.format.GeoJSON();
var features____11 = format____11.readFeatures(json____11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____11.addFeatures(features____11);
var lyr____11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____11, 
                style: style____11,
                popuplayertitle: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องโบ',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องโบ'
            });
var format____12 = new ol.format.GeoJSON();
var features____12 = format____12.readFeatures(json____12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____12.addFeatures(features____12);
var lyr____12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____12, 
                style: style____12,
                popuplayertitle: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องโด',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องโด'
            });
var format____13 = new ol.format.GeoJSON();
var features____13 = format____13.readFeatures(json____13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____13.addFeatures(features____13);
var lyr____13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____13, 
                style: style____13,
                popuplayertitle: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างของไนซ์',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างของไนซ์'
            });
var format____14 = new ol.format.GeoJSON();
var features____14 = format____14.readFeatures(json____14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____14.addFeatures(features____14);
var lyr____14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____14, 
                style: style____14,
                popuplayertitle: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่าง.เอิร์ท',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่าง.เอิร์ท'
            });
var format____15 = new ol.format.GeoJSON();
var features____15 = format____15.readFeatures(json____15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____15.addFeatures(features____15);
var lyr____15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____15, 
                style: style____15,
                popuplayertitle: 'รวมทุกอย่าง_—_เนินชะลอความเร็วหลุมบ่อถนนชำรุด',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เนินชะลอความเร็วหลุมบ่อถนนชำรุด'
            });
var format____16 = new ol.format.GeoJSON();
var features____16 = format____16.readFeatures(json____16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____16.addFeatures(features____16);
var lyr____16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____16, 
                style: style____16,
                popuplayertitle: 'รวมทุกอย่าง_—_จุดทิ้งขยะและถังขยะ',
                interactive: true,
                title: 'รวมทุกอย่าง_—_จุดทิ้งขยะและถังขยะ'
            });
var format___Copy_of_Layer_1_17 = new ol.format.GeoJSON();
var features___Copy_of_Layer_1_17 = format___Copy_of_Layer_1_17.readFeatures(json___Copy_of_Layer_1_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource___Copy_of_Layer_1_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource___Copy_of_Layer_1_17.addFeatures(features___Copy_of_Layer_1_17);
var lyr___Copy_of_Layer_1_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource___Copy_of_Layer_1_17, 
                style: style___Copy_of_Layer_1_17,
                popuplayertitle: 'รวมทุกอย่าง_—_Copy_of_Layer_1',
                interactive: true,
                title: 'รวมทุกอย่าง_—_Copy_of_Layer_1'
            });
var format____2_18 = new ol.format.GeoJSON();
var features____2_18 = format____2_18.readFeatures(json____2_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____2_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____2_18.addFeatures(features____2_18);
var lyr____2_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____2_18, 
                style: style____2_18,
                popuplayertitle: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องใบเตย_#2',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องใบเตย_#2'
            });
var format____19 = new ol.format.GeoJSON();
var features____19 = format____19.readFeatures(json____19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____19.addFeatures(features____19);
var lyr____19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____19, 
                style: style____19,
                popuplayertitle: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องโบ',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องโบ'
            });
var format____20 = new ol.format.GeoJSON();
var features____20 = format____20.readFeatures(json____20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____20.addFeatures(features____20);
var lyr____20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____20, 
                style: style____20,
                popuplayertitle: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องโด',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างน้องโด'
            });
var format____21 = new ol.format.GeoJSON();
var features____21 = format____21.readFeatures(json____21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____21.addFeatures(features____21);
var lyr____21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____21, 
                style: style____21,
                popuplayertitle: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างของไนซ์',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่างของไนซ์'
            });
var format____22 = new ol.format.GeoJSON();
var features____22 = format____22.readFeatures(json____22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____22.addFeatures(features____22);
var lyr____22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____22, 
                style: style____22,
                popuplayertitle: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่าง.เอิร์ท',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เสาไฟฟ้าส่องสว่าง.เอิร์ท'
            });
var format____23 = new ol.format.GeoJSON();
var features____23 = format____23.readFeatures(json____23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____23.addFeatures(features____23);
var lyr____23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____23, 
                style: style____23,
                popuplayertitle: 'รวมทุกอย่าง_—_เนินชะลอความเร็วหลุมบ่อถนนชำรุด',
                interactive: true,
                title: 'รวมทุกอย่าง_—_เนินชะลอความเร็วหลุมบ่อถนนชำรุด'
            });
var format____24 = new ol.format.GeoJSON();
var features____24 = format____24.readFeatures(json____24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource____24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource____24.addFeatures(features____24);
var lyr____24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource____24, 
                style: style____24,
                popuplayertitle: 'รวมทุกอย่าง_—_จุดทิ้งขยะและถังขยะ',
                interactive: true,
                title: 'รวมทุกอย่าง_—_จุดทิ้งขยะและถังขยะ'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr___Copy_of_Layer_1_1.setVisible(true);lyr____2_2.setVisible(true);lyr____3.setVisible(true);lyr____4.setVisible(true);lyr____5.setVisible(true);lyr____6.setVisible(true);lyr____7.setVisible(true);lyr____8.setVisible(true);lyr___Copy_of_Layer_1_9.setVisible(true);lyr____2_10.setVisible(true);lyr____11.setVisible(true);lyr____12.setVisible(true);lyr____13.setVisible(true);lyr____14.setVisible(true);lyr____15.setVisible(true);lyr____16.setVisible(true);lyr___Copy_of_Layer_1_17.setVisible(true);lyr____2_18.setVisible(true);lyr____19.setVisible(true);lyr____20.setVisible(true);lyr____21.setVisible(true);lyr____22.setVisible(true);lyr____23.setVisible(true);lyr____24.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr___Copy_of_Layer_1_1,lyr____2_2,lyr____3,lyr____4,lyr____5,lyr____6,lyr____7,lyr____8,lyr___Copy_of_Layer_1_9,lyr____2_10,lyr____11,lyr____12,lyr____13,lyr____14,lyr____15,lyr____16,lyr___Copy_of_Layer_1_17,lyr____2_18,lyr____19,lyr____20,lyr____21,lyr____22,lyr____23,lyr____24];
lyr___Copy_of_Layer_1_1.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____2_2.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____3.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____4.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____5.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____6.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____7.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____8.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr___Copy_of_Layer_1_9.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____2_10.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____11.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____12.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____13.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____14.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____15.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____16.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr___Copy_of_Layer_1_17.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____2_18.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____19.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____20.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____21.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____22.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____23.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr____24.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr___Copy_of_Layer_1_1.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____2_2.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____3.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____4.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____5.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____6.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____7.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____8.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr___Copy_of_Layer_1_9.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____2_10.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____11.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____12.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____13.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____14.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____15.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____16.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr___Copy_of_Layer_1_17.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____2_18.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____19.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____20.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____21.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____22.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____23.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr____24.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr___Copy_of_Layer_1_1.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____2_2.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____3.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____4.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____5.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____6.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____7.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____8.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr___Copy_of_Layer_1_9.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____2_10.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____11.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____12.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____13.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____14.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____15.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____16.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr___Copy_of_Layer_1_17.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____2_18.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____19.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____20.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____21.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____22.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____23.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____24.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr____24.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});