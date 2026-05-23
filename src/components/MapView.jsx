import { useEffect, useRef } from "react";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import Feature from "ol/Feature";
import Point from "ol/geom/Point";
import { fromLonLat } from "ol/proj";
import { defaults as defaultControls } from "ol/control";
import "ol/ol.css";

export default function MapView({ userLocation }) {
  const mapRef = useRef();
  const vectorSource = useRef(new VectorSource());

  // 1. KHỞI TẠO BẢN ĐỒ
  useEffect(() => {
    const map = new Map({
      target: mapRef.current,
      controls: defaultControls(),
      layers: [
        new TileLayer({ source: new OSM() }),
        new VectorLayer({ source: vectorSource.current }), 
      ],
      view: new View({
        center: fromLonLat([105.804817, 21.028511]),
        zoom: 13,
      }),
    });

    // --- THÊM ĐOẠN NÀY VÀO ĐÂY ---
    mapRef.current.map = map; // Gán đối tượng map vào ref để dùng ở useEffect khác
    // ------------------------------

    return () => map.setTarget(undefined);
  }, []);

  // 2. CẬP NHẬT VỊ TRÍ KHI BẤM NÚT
  useEffect(() => {
    if (!userLocation) return;

    // Vẽ marker vị trí
    const marker = new Feature({
      geometry: new Point(fromLonLat([userLocation.lng, userLocation.lat])),
    });
    vectorSource.current.clear();
    vectorSource.current.addFeature(marker);

    // --- THÊM ĐOẠN NÀY VÀO ĐÂY ---
    const map = mapRef.current.map;
    if (map) {
      map.getView().animate({
        center: fromLonLat([userLocation.lng, userLocation.lat]),
        zoom: 16,
        duration: 1000
      });
    }
    // ------------------------------
    
  }, [userLocation]);

  return (
    <div className="map-container">
      <div ref={mapRef} style={{ width: "100%", height: "600px" }} />
    </div>
  );
}