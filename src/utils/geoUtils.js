const toRad = (deg) => (deg * Math.PI) / 180;

export const haversineDistanceKm = (lat1, lng1, lat2, lng2) => {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

export const checkJurisdiction = (lat, lng) => {
  const polsekLat = parseFloat(process.env.POLSEK_LAT || '-7.75419');
  const polsekLng = parseFloat(process.env.POLSEK_LNG || '110.50031');
  const maxRadiusKm = parseFloat(process.env.JURISDICTION_RADIUS_KM || '7');
  const westBoundary = parseFloat(process.env.WEST_BOUNDARY_LNG || '110.4835');

  const distanceKm = haversineDistanceKm(polsekLat, polsekLng, lat, lng);
  const outOfJurisdiction = distanceKm > maxRadiusKm || lng < westBoundary;

  return { distanceKm, outOfJurisdiction };
};