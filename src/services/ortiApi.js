export async function getOrti() {
  const res = await fetch("/data/orti.geojson");
  const data = await res.json();

  return data.features.map((f) => {
    const coords =
      f.geometry.coordinates?.[0]?.[0] || f.geometry.coordinates?.[0];

    const lng = coords[0];
    const lat = coords[1];

    return {
      id: f.properties.obj_id,
      nome: f.properties.località,
      municipio: f.properties.municipio,
      superficie: f.properties.area_mq,
      lng,
      lat,
    };
  });
}
