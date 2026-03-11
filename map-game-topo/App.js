import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text, SafeAreaView, Animated, Easing } from 'react-native';
import MapView, { PROVIDER_DEFAULT, Circle } from 'react-native-maps';
import { useState, useRef, useEffect, useCallback } from 'react';

const CAPITALS = [
  { name: 'Kabul', country: 'Afghanistan', latitude: 34.5553, longitude: 69.2075 },
  { name: 'Tirana', country: 'Albania', latitude: 41.3275, longitude: 19.8187 },
  { name: 'Algiers', country: 'Algeria', latitude: 36.7372, longitude: 3.0865 },
  { name: 'Andorra la Vella', country: 'Andorra', latitude: 42.5063, longitude: 1.5218 },
  { name: 'Luanda', country: 'Angola', latitude: -8.8368, longitude: 13.2343 },
  { name: "Saint John's", country: 'Antigua and Barbuda', latitude: 17.1175, longitude: -61.8456 },
  { name: 'Buenos Aires', country: 'Argentina', latitude: -34.6037, longitude: -58.3816 },
  { name: 'Yerevan', country: 'Armenia', latitude: 40.1872, longitude: 44.5152 },
  { name: 'Canberra', country: 'Australia', latitude: -35.2809, longitude: 149.1300 },
  { name: 'Vienna', country: 'Austria', latitude: 48.2092, longitude: 16.3728 },
  { name: 'Baku', country: 'Azerbaijan', latitude: 40.4093, longitude: 49.8671 },
  { name: 'Nassau', country: 'Bahamas', latitude: 25.0480, longitude: -77.3554 },
  { name: 'Manama', country: 'Bahrain', latitude: 26.2154, longitude: 50.5832 },
  { name: 'Dhaka', country: 'Bangladesh', latitude: 23.7106, longitude: 90.3978 },
  { name: 'Bridgetown', country: 'Barbados', latitude: 13.1000, longitude: -59.6167 },
  { name: 'Minsk', country: 'Belarus', latitude: 53.9045, longitude: 27.5615 },
  { name: 'Brussels', country: 'Belgium', latitude: 50.8503, longitude: 4.3517 },
  { name: 'Belmopan', country: 'Belize', latitude: 17.2514, longitude: -88.7590 },
  { name: 'Porto-Novo', country: 'Benin', latitude: 6.3703, longitude: 2.3912 },
  { name: 'Thimphu', country: 'Bhutan', latitude: 27.4716, longitude: 89.6386 },
  { name: 'Sucre', country: 'Bolivia', latitude: -19.0421, longitude: -65.2559 },
  { name: 'Sarajevo', country: 'Bosnia and Herzegovina', latitude: 43.8564, longitude: 18.4131 },
  { name: 'Gaborone', country: 'Botswana', latitude: -24.6282, longitude: 25.9231 },
  { name: 'Brasília', country: 'Brazil', latitude: -15.7801, longitude: -47.9292 },
  { name: 'Bandar Seri Begawan', country: 'Brunei', latitude: 4.9431, longitude: 114.9425 },
  { name: 'Sofia', country: 'Bulgaria', latitude: 42.6977, longitude: 23.3219 },
  { name: 'Ouagadougou', country: 'Burkina Faso', latitude: 12.3569, longitude: -1.5352 },
  { name: 'Bujumbura', country: 'Burundi', latitude: -3.3818, longitude: 29.3622 },
  { name: 'Praia', country: 'Cape Verde', latitude: 14.9315, longitude: -23.5134 },
  { name: 'Phnom Penh', country: 'Cambodia', latitude: 11.5625, longitude: 104.9160 },
  { name: 'Yaoundé', country: 'Cameroon', latitude: 3.8667, longitude: 11.5167 },
  { name: 'Ottawa', country: 'Canada', latitude: 45.4215, longitude: -75.6972 },
  { name: 'Bangui', country: 'Central African Republic', latitude: 4.3612, longitude: 18.5550 },
  { name: "N'Djamena", country: 'Chad', latitude: 12.1048, longitude: 15.0445 },
  { name: 'Santiago', country: 'Chile', latitude: -33.4569, longitude: -70.6483 },
  { name: 'Beijing', country: 'China', latitude: 39.9042, longitude: 116.4074 },
  { name: 'Bogotá', country: 'Colombia', latitude: 4.7110, longitude: -74.0721 },
  { name: 'Moroni', country: 'Comoros', latitude: -11.7022, longitude: 43.2551 },
  { name: 'Kinshasa', country: 'DR Congo', latitude: -4.3217, longitude: 15.3222 },
  { name: 'Brazzaville', country: 'Republic of Congo', latitude: -4.2661, longitude: 15.2832 },
  { name: 'San José', country: 'Costa Rica', latitude: 9.9281, longitude: -84.0907 },
  { name: 'Zagreb', country: 'Croatia', latitude: 45.8150, longitude: 15.9819 },
  { name: 'Havana', country: 'Cuba', latitude: 23.1136, longitude: -82.3666 },
  { name: 'Nicosia', country: 'Cyprus', latitude: 35.1676, longitude: 33.3736 },
  { name: 'Prague', country: 'Czech Republic', latitude: 50.0755, longitude: 14.4378 },
  { name: 'Copenhagen', country: 'Denmark', latitude: 55.6761, longitude: 12.5683 },
  { name: 'Djibouti', country: 'Djibouti', latitude: 11.5886, longitude: 43.1451 },
  { name: 'Roseau', country: 'Dominica', latitude: 15.3009, longitude: -61.3882 },
  { name: 'Santo Domingo', country: 'Dominican Republic', latitude: 18.4861, longitude: -69.9312 },
  { name: 'Dili', country: 'East Timor', latitude: -8.5569, longitude: 125.5788 },
  { name: 'Quito', country: 'Ecuador', latitude: -0.2295, longitude: -78.5243 },
  { name: 'Cairo', country: 'Egypt', latitude: 30.0444, longitude: 31.2357 },
  { name: 'San Salvador', country: 'El Salvador', latitude: 13.6929, longitude: -89.2182 },
  { name: 'Malabo', country: 'Equatorial Guinea', latitude: 3.7500, longitude: 8.7833 },
  { name: 'Asmara', country: 'Eritrea', latitude: 15.3389, longitude: 38.9310 },
  { name: 'Tallinn', country: 'Estonia', latitude: 59.4370, longitude: 24.7536 },
  { name: 'Mbabane', country: 'Eswatini', latitude: -26.3186, longitude: 31.1410 },
  { name: 'Addis Ababa', country: 'Ethiopia', latitude: 9.0320, longitude: 38.7469 },
  { name: 'Suva', country: 'Fiji', latitude: -18.1416, longitude: 178.4419 },
  { name: 'Helsinki', country: 'Finland', latitude: 60.1699, longitude: 24.9384 },
  { name: 'Paris', country: 'France', latitude: 48.8566, longitude: 2.3522 },
  { name: 'Libreville', country: 'Gabon', latitude: 0.3901, longitude: 9.4544 },
  { name: 'Banjul', country: 'Gambia', latitude: 13.4549, longitude: -16.5790 },
  { name: 'Tbilisi', country: 'Georgia', latitude: 41.6938, longitude: 44.8015 },
  { name: 'Berlin', country: 'Germany', latitude: 52.5200, longitude: 13.4050 },
  { name: 'Accra', country: 'Ghana', latitude: 5.6037, longitude: -0.1870 },
  { name: 'Athens', country: 'Greece', latitude: 37.9838, longitude: 23.7275 },
  { name: "St. George's", country: 'Grenada', latitude: 12.0561, longitude: -61.7488 },
  { name: 'Guatemala City', country: 'Guatemala', latitude: 14.6349, longitude: -90.5069 },
  { name: 'Conakry', country: 'Guinea', latitude: 9.6966, longitude: -13.5780 },
  { name: 'Bissau', country: 'Guinea-Bissau', latitude: 11.8636, longitude: -15.5977 },
  { name: 'Georgetown', country: 'Guyana', latitude: 6.8013, longitude: -58.1551 },
  { name: 'Port-au-Prince', country: 'Haiti', latitude: 18.5944, longitude: -72.3074 },
  { name: 'Tegucigalpa', country: 'Honduras', latitude: 14.0723, longitude: -87.2020 },
  { name: 'Budapest', country: 'Hungary', latitude: 47.4979, longitude: 19.0402 },
  { name: 'Reykjavik', country: 'Iceland', latitude: 64.1355, longitude: -21.8954 },
  { name: 'New Delhi', country: 'India', latitude: 28.6139, longitude: 77.2090 },
  { name: 'Jakarta', country: 'Indonesia', latitude: -6.2088, longitude: 106.8456 },
  { name: 'Tehran', country: 'Iran', latitude: 35.6892, longitude: 51.3890 },
  { name: 'Baghdad', country: 'Iraq', latitude: 33.3152, longitude: 44.3661 },
  { name: 'Dublin', country: 'Ireland', latitude: 53.3498, longitude: -6.2603 },
  { name: 'Jerusalem', country: 'Israel', latitude: 31.7683, longitude: 35.2137 },
  { name: 'Rome', country: 'Italy', latitude: 41.9028, longitude: 12.4964 },
  { name: 'Kingston', country: 'Jamaica', latitude: 17.9970, longitude: -76.7936 },
  { name: 'Tokyo', country: 'Japan', latitude: 35.6762, longitude: 139.6503 },
  { name: 'Amman', country: 'Jordan', latitude: 31.9454, longitude: 35.9284 },
  { name: 'Astana', country: 'Kazakhstan', latitude: 51.1801, longitude: 71.4460 },
  { name: 'Nairobi', country: 'Kenya', latitude: -1.2921, longitude: 36.8219 },
  { name: 'Tarawa', country: 'Kiribati', latitude: 1.3290, longitude: 172.9790 },
  { name: 'Pyongyang', country: 'North Korea', latitude: 39.0194, longitude: 125.7381 },
  { name: 'Seoul', country: 'South Korea', latitude: 37.5665, longitude: 126.9780 },
  { name: 'Pristina', country: 'Kosovo', latitude: 42.6629, longitude: 21.1655 },
  { name: 'Kuwait City', country: 'Kuwait', latitude: 29.3759, longitude: 47.9774 },
  { name: 'Bishkek', country: 'Kyrgyzstan', latitude: 42.8746, longitude: 74.5698 },
  { name: 'Vientiane', country: 'Laos', latitude: 17.9757, longitude: 102.6331 },
  { name: 'Riga', country: 'Latvia', latitude: 56.9496, longitude: 24.1052 },
  { name: 'Beirut', country: 'Lebanon', latitude: 33.8938, longitude: 35.5018 },
  { name: 'Maseru', country: 'Lesotho', latitude: -29.3167, longitude: 27.4833 },
  { name: 'Monrovia', country: 'Liberia', latitude: 6.3005, longitude: -10.7969 },
  { name: 'Tripoli', country: 'Libya', latitude: 32.9022, longitude: 13.1800 },
  { name: 'Vaduz', country: 'Liechtenstein', latitude: 47.1410, longitude: 9.5209 },
  { name: 'Vilnius', country: 'Lithuania', latitude: 54.6872, longitude: 25.2797 },
  { name: 'Luxembourg City', country: 'Luxembourg', latitude: 49.6117, longitude: 6.1319 },
  { name: 'Skopje', country: 'North Macedonia', latitude: 41.9965, longitude: 21.4314 },
  { name: 'Antananarivo', country: 'Madagascar', latitude: -18.9137, longitude: 47.5361 },
  { name: 'Lilongwe', country: 'Malawi', latitude: -13.9669, longitude: 33.7873 },
  { name: 'Kuala Lumpur', country: 'Malaysia', latitude: 3.1390, longitude: 101.6869 },
  { name: 'Malé', country: 'Maldives', latitude: 4.1755, longitude: 73.5093 },
  { name: 'Bamako', country: 'Mali', latitude: 12.6392, longitude: -8.0029 },
  { name: 'Valletta', country: 'Malta', latitude: 35.8997, longitude: 14.5147 },
  { name: 'Majuro', country: 'Marshall Islands', latitude: 7.1167, longitude: 171.1833 },
  { name: 'Nouakchott', country: 'Mauritania', latitude: 18.0735, longitude: -15.9582 },
  { name: 'Port Louis', country: 'Mauritius', latitude: -20.1654, longitude: 57.4896 },
  { name: 'Mexico City', country: 'Mexico', latitude: 19.4326, longitude: -99.1332 },
  { name: 'Palikir', country: 'Micronesia', latitude: 6.9248, longitude: 158.1618 },
  { name: 'Chișinău', country: 'Moldova', latitude: 47.0105, longitude: 28.8638 },
  { name: 'Monaco', country: 'Monaco', latitude: 43.7333, longitude: 7.4167 },
  { name: 'Ulaanbaatar', country: 'Mongolia', latitude: 47.8864, longitude: 106.9057 },
  { name: 'Podgorica', country: 'Montenegro', latitude: 42.4304, longitude: 19.2594 },
  { name: 'Rabat', country: 'Morocco', latitude: 34.0209, longitude: -6.8416 },
  { name: 'Maputo', country: 'Mozambique', latitude: -25.9692, longitude: 32.5732 },
  { name: 'Naypyidaw', country: 'Myanmar', latitude: 19.7450, longitude: 96.1297 },
  { name: 'Windhoek', country: 'Namibia', latitude: -22.5609, longitude: 17.0658 },
  { name: 'Yaren', country: 'Nauru', latitude: -0.5477, longitude: 166.9209 },
  { name: 'Kathmandu', country: 'Nepal', latitude: 27.7172, longitude: 85.3240 },
  { name: 'Amsterdam', country: 'Netherlands', latitude: 52.3676, longitude: 4.9041 },
  { name: 'Wellington', country: 'New Zealand', latitude: -41.2865, longitude: 174.7762 },
  { name: 'Managua', country: 'Nicaragua', latitude: 12.1148, longitude: -86.2362 },
  { name: 'Niamey', country: 'Niger', latitude: 13.5137, longitude: 2.1098 },
  { name: 'Abuja', country: 'Nigeria', latitude: 9.0765, longitude: 7.3986 },
  { name: 'Oslo', country: 'Norway', latitude: 59.9139, longitude: 10.7522 },
  { name: 'Muscat', country: 'Oman', latitude: 23.5880, longitude: 58.3829 },
  { name: 'Islamabad', country: 'Pakistan', latitude: 33.7215, longitude: 73.0433 },
  { name: 'Ngerulmud', country: 'Palau', latitude: 7.5004, longitude: 134.6241 },
  { name: 'Panama City', country: 'Panama', latitude: 8.9936, longitude: -79.5197 },
  { name: 'Port Moresby', country: 'Papua New Guinea', latitude: -9.4438, longitude: 147.1803 },
  { name: 'Asunción', country: 'Paraguay', latitude: -25.2637, longitude: -57.5759 },
  { name: 'Lima', country: 'Peru', latitude: -12.0464, longitude: -77.0428 },
  { name: 'Manila', country: 'Philippines', latitude: 14.5995, longitude: 120.9842 },
  { name: 'Warsaw', country: 'Poland', latitude: 52.2297, longitude: 21.0122 },
  { name: 'Lisbon', country: 'Portugal', latitude: 38.7223, longitude: -9.1393 },
  { name: 'Doha', country: 'Qatar', latitude: 25.2854, longitude: 51.5310 },
  { name: 'Bucharest', country: 'Romania', latitude: 44.4268, longitude: 26.1025 },
  { name: 'Moscow', country: 'Russia', latitude: 55.7558, longitude: 37.6173 },
  { name: 'Kigali', country: 'Rwanda', latitude: -1.9441, longitude: 30.0619 },
  { name: 'Basseterre', country: 'Saint Kitts and Nevis', latitude: 17.3026, longitude: -62.7177 },
  { name: 'Castries', country: 'Saint Lucia', latitude: 14.0101, longitude: -60.9875 },
  { name: 'Kingstown', country: 'Saint Vincent and the Grenadines', latitude: 13.1600, longitude: -61.2248 },
  { name: 'Apia', country: 'Samoa', latitude: -13.8506, longitude: -171.7514 },
  { name: 'San Marino', country: 'San Marino', latitude: 43.9424, longitude: 12.4578 },
  { name: 'São Tomé', country: 'São Tomé and Príncipe', latitude: 0.3365, longitude: 6.7273 },
  { name: 'Riyadh', country: 'Saudi Arabia', latitude: 24.6877, longitude: 46.7219 },
  { name: 'Dakar', country: 'Senegal', latitude: 14.7167, longitude: -17.4677 },
  { name: 'Belgrade', country: 'Serbia', latitude: 44.8176, longitude: 20.4633 },
  { name: 'Victoria', country: 'Seychelles', latitude: -4.6191, longitude: 55.4513 },
  { name: 'Freetown', country: 'Sierra Leone', latitude: 8.4840, longitude: -13.2344 },
  { name: 'Singapore', country: 'Singapore', latitude: 1.3521, longitude: 103.8198 },
  { name: 'Bratislava', country: 'Slovakia', latitude: 48.1486, longitude: 17.1077 },
  { name: 'Ljubljana', country: 'Slovenia', latitude: 46.0569, longitude: 14.5058 },
  { name: 'Honiara', country: 'Solomon Islands', latitude: -9.4456, longitude: 160.0271 },
  { name: 'Mogadishu', country: 'Somalia', latitude: 2.0469, longitude: 45.3182 },
  { name: 'Pretoria', country: 'South Africa', latitude: -25.7461, longitude: 28.1881 },
  { name: 'Juba', country: 'South Sudan', latitude: 4.8594, longitude: 31.5713 },
  { name: 'Madrid', country: 'Spain', latitude: 40.4168, longitude: -3.7038 },
  { name: 'Sri Jayawardenepura Kotte', country: 'Sri Lanka', latitude: 6.9108, longitude: 79.8878 },
  { name: 'Khartoum', country: 'Sudan', latitude: 15.5007, longitude: 32.5599 },
  { name: 'Paramaribo', country: 'Suriname', latitude: 5.8520, longitude: -55.2038 },
  { name: 'Stockholm', country: 'Sweden', latitude: 59.3293, longitude: 18.0686 },
  { name: 'Bern', country: 'Switzerland', latitude: 46.9480, longitude: 7.4474 },
  { name: 'Damascus', country: 'Syria', latitude: 33.5138, longitude: 36.2765 },
  { name: 'Taipei', country: 'Taiwan', latitude: 25.0330, longitude: 121.5654 },
  { name: 'Dushanbe', country: 'Tajikistan', latitude: 38.5598, longitude: 68.7870 },
  { name: 'Dodoma', country: 'Tanzania', latitude: -6.1722, longitude: 35.7395 },
  { name: 'Bangkok', country: 'Thailand', latitude: 13.7563, longitude: 100.5018 },
  { name: 'Lomé', country: 'Togo', latitude: 6.1375, longitude: 1.2123 },
  { name: "Nuku'alofa", country: 'Tonga', latitude: -21.1393, longitude: -175.2049 },
  { name: 'Port of Spain', country: 'Trinidad and Tobago', latitude: 10.6596, longitude: -61.4789 },
  { name: 'Tunis', country: 'Tunisia', latitude: 36.8190, longitude: 10.1658 },
  { name: 'Ankara', country: 'Turkey', latitude: 39.9334, longitude: 32.8597 },
  { name: 'Ashgabat', country: 'Turkmenistan', latitude: 37.9601, longitude: 58.3261 },
  { name: 'Funafuti', country: 'Tuvalu', latitude: -8.5243, longitude: 179.1942 },
  { name: 'Kampala', country: 'Uganda', latitude: 0.3476, longitude: 32.5825 },
  { name: 'Kyiv', country: 'Ukraine', latitude: 50.4501, longitude: 30.5234 },
  { name: 'Abu Dhabi', country: 'United Arab Emirates', latitude: 24.4539, longitude: 54.3773 },
  { name: 'London', country: 'United Kingdom', latitude: 51.5074, longitude: -0.1278 },
  { name: 'Washington D.C.', country: 'United States', latitude: 38.9072, longitude: -77.0369 },
  { name: 'Montevideo', country: 'Uruguay', latitude: -34.9011, longitude: -56.1645 },
  { name: 'Tashkent', country: 'Uzbekistan', latitude: 41.2995, longitude: 69.2401 },
  { name: 'Port Vila', country: 'Vanuatu', latitude: -17.7334, longitude: 168.3210 },
  { name: 'Vatican City', country: 'Vatican', latitude: 41.9029, longitude: 12.4534 },
  { name: 'Caracas', country: 'Venezuela', latitude: 10.4806, longitude: -66.9036 },
  { name: 'Hanoi', country: 'Vietnam', latitude: 21.0285, longitude: 105.8542 },
  { name: 'Sanaa', country: 'Yemen', latitude: 15.3694, longitude: 44.1910 },
  { name: 'Lusaka', country: 'Zambia', latitude: -15.4167, longitude: 28.2833 },
  { name: 'Harare', country: 'Zimbabwe', latitude: -17.8252, longitude: 31.0335 },
];

const NEARBY_DEGREES = 8;
const HIT_DEGREES = 2;

function getDistance(lat1, lng1, lat2, lng2) {
  return Math.sqrt(Math.pow(lat1 - lat2, 2) + Math.pow(lng1 - lng2, 2));
}

function pickRandom(excludeName) {
  const pool = CAPITALS.filter(c => c.name !== excludeName);
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function App() {
  const firstTarget = pickRandom(null);
  const [target, setTarget] = useState(firstTarget);
  const [coords, setCoords] = useState({ lat: 20, lng: 10 });
  const [score, setScore] = useState(0);
  const [nearby, setNearby] = useState(false);
  const [hit, setHit] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [celebrationCity, setCelebrationCity] = useState('');

  const coordsRef = useRef({ lat: 20, lng: 10 });
  const targetRef = useRef(firstTarget);
  const celebratingRef = useRef(false);

  const pulseAnim = useRef(new Animated.Value(0)).current;
  const pulseLoop = useRef(null);
  const foundAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (nearby) {
      pulseLoop.current = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 0, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        ])
      );
      pulseLoop.current.start();
    } else {
      pulseLoop.current?.stop();
      pulseAnim.setValue(0);
    }
    return () => pulseLoop.current?.stop();
  }, [nearby]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (celebratingRef.current) return;
      const { lat, lng } = coordsRef.current;
      const t = targetRef.current;
      const dist = getDistance(lat, lng, t.latitude, t.longitude);
      setNearby(dist < NEARBY_DEGREES);
      setHit(dist < HIT_DEGREES);
      if (dist < HIT_DEGREES) {
        celebratingRef.current = true;
        const scoredCity = `${t.name}, ${t.country}`;
        const next = pickRandom(t.name);
        targetRef.current = next;
        setNearby(false);
        setHit(false);
        setCelebrating(true);
        setCelebrationCity(scoredCity);
        setScore(s => s + 1);
        setTarget(next);
        foundAnim.setValue(0);
        Animated.sequence([
          Animated.timing(foundAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.delay(1400),
          Animated.timing(foundAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
        ]).start(() => {
          setCelebrating(false);
          celebratingRef.current = false;
        });
      }
    }, 300);
    return () => clearInterval(interval);
  }, []);

  const onRegionChange = useCallback((r) => {
    coordsRef.current = { lat: r.latitude, lng: r.longitude };
    setCoords({ lat: r.latitude, lng: r.longitude });
  }, []);

  const pulseScale = pulseAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.6] });
  const pulseOpacity = pulseAnim.interpolate({ inputRange: [0, 1], outputRange: [0.7, 0.1] });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>🌍 Capital Finder</Text>
          <Text style={styles.subtitle}>{CAPITALS.length} capitals · Find with crosshair</Text>
        </View>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreLabel}>SCORE</Text>
          <Text style={styles.scoreValue}>{score}</Text>
        </View>
      </View>

      <View style={[styles.targetBanner, nearby && styles.targetBannerNearby]}>
        <Text style={styles.targetLabel}>FIND: </Text>
        <View style={styles.targetCityBlock}>
          <Text style={[styles.targetCity, nearby && styles.targetCityNearby]}>{target.name}</Text>
          <Text style={[styles.targetCountry, nearby && styles.targetCountryNearby]}>{target.country}</Text>
        </View>
        {nearby && !hit && <Text style={styles.warmText}>🔥 Getting warm!</Text>}
        {hit && <Text style={styles.hotText}>🎯 RIGHT THERE!</Text>}
      </View>

      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          provider={PROVIDER_DEFAULT}
          initialRegion={{ latitude: 20, longitude: 10, latitudeDelta: 60, longitudeDelta: 60 }}
          onRegionChange={onRegionChange}
          mapType="standard"
          showsCompass={true}
          zoomEnabled={true}
          scrollEnabled={!celebrating}
          pitchEnabled={false}
        >
          {nearby && (
            <Circle
              center={{ latitude: target.latitude, longitude: target.longitude }}
              radius={hit ? 180000 : 350000}
              strokeColor='#ff2222'
              fillColor='rgba(255,30,30,0.15)'
              strokeWidth={2}
            />
          )}
        </MapView>

        {nearby && (
          <View style={styles.pulseWrapper} pointerEvents="none">
            <Animated.View style={[
              styles.pulseRing,
              { transform: [{ scale: pulseScale }], opacity: pulseOpacity, borderColor: '#ff2222' }
            ]} />
          </View>
        )}

        <View style={styles.crosshairContainer} pointerEvents="none">
          <View style={[styles.crosshairH, hit && styles.crosshairHit]} />
          <View style={[styles.crosshairV, hit && styles.crosshairHit]} />
          <View style={[styles.crosshairDot, hit && styles.crosshairDotHit]} />
        </View>

        <View style={styles.coordsBadge} pointerEvents="none">
          <Text style={styles.coordsText}>
            {Math.abs(coords.lat).toFixed(3)}°{coords.lat >= 0 ? 'N' : 'S'}{'  '}{Math.abs(coords.lng).toFixed(3)}°{coords.lng >= 0 ? 'E' : 'W'}
          </Text>
        </View>

        {celebrating && (
          <Animated.View style={[styles.foundOverlay, { opacity: foundAnim }]}>
            <Text style={styles.foundText}>✓ Found it!</Text>
            <Text style={styles.foundCity}>{celebrationCity}</Text>
            <Text style={styles.foundSub}>+1 point</Text>
          </Animated.View>
        )}
      </View>

      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0f1e' },
  header: {
    paddingHorizontal: 16, paddingVertical: 10,
    backgroundColor: '#0a0f1e',
    borderBottomWidth: 1, borderBottomColor: '#1e3a5f',
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  title: { color: '#c8d8f0', fontSize: 18, fontWeight: '700', letterSpacing: 1 },
  subtitle: { color: '#4a6fa5', fontSize: 11, marginTop: 2 },
  scoreBox: {
    alignItems: 'center', backgroundColor: '#0d1f3c',
    borderRadius: 10, paddingHorizontal: 16, paddingVertical: 6,
    borderWidth: 1, borderColor: '#1e3a5f',
  },
  scoreLabel: { color: '#4a6fa5', fontSize: 10, letterSpacing: 2, fontWeight: '600' },
  scoreValue: { color: '#c8d8f0', fontSize: 26, fontWeight: '800', lineHeight: 30 },
  targetBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 16, paddingVertical: 8,
    backgroundColor: '#0d1f3c',
    borderBottomWidth: 1, borderBottomColor: '#1e3a5f',
  },
  targetBannerNearby: { backgroundColor: '#0d2a1f', borderBottomColor: '#1a5c3a' },
  targetLabel: { color: '#4a6fa5', fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  targetCityBlock: { flex: 1 },
  targetCity: { color: '#c8d8f0', fontSize: 17, fontWeight: '800' },
  targetCityNearby: { color: '#4cffaa' },
  targetCountry: { color: '#4a6fa5', fontSize: 12, fontWeight: '500', marginTop: 1 },
  targetCountryNearby: { color: '#2aaa77' },
  warmText: { color: '#ffaa33', fontSize: 13, fontWeight: '600' },
  hotText: { color: '#00ffaa', fontSize: 13, fontWeight: '800' },
  mapContainer: { flex: 1, position: 'relative' },
  map: { flex: 1 },
  pulseWrapper: {
    position: 'absolute', top: '50%', left: '50%',
    width: 0, height: 0, alignItems: 'center', justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: 80, height: 80, borderRadius: 40, borderWidth: 3,
    marginLeft: -40, marginTop: -40,
  },
  crosshairContainer: { position: 'absolute', top: '50%', left: '50%', width: 0, height: 0 },
  crosshairH: {
    position: 'absolute', width: 28, height: 1.5,
    backgroundColor: 'rgba(100,180,255,0.8)', top: -0.75, left: -14,
  },
  crosshairV: {
    position: 'absolute', width: 1.5, height: 28,
    backgroundColor: 'rgba(100,180,255,0.8)', top: -14, left: -0.75,
  },
  crosshairHit: { backgroundColor: '#00ffaa' },
  crosshairDot: {
    position: 'absolute', width: 5, height: 5, borderRadius: 3,
    backgroundColor: 'rgba(100,180,255,0.9)', marginLeft: -2.5, marginTop: -2.5,
  },
  crosshairDotHit: { backgroundColor: '#00ffaa' },
  coordsBadge: {
    position: 'absolute', bottom: 16, left: 12,
    backgroundColor: 'rgba(10,15,30,0.85)',
    paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: 6, borderWidth: 1, borderColor: '#1e3a5f',
  },
  coordsText: { color: '#6b9fd4', fontSize: 12, fontFamily: 'monospace' },
  foundOverlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,40,25,0.75)',
    alignItems: 'center', justifyContent: 'center',
  },
  foundText: { color: '#00ffaa', fontSize: 38, fontWeight: '900', letterSpacing: 1 },
  foundCity: { color: '#ffffff', fontSize: 22, fontWeight: '700', marginTop: 6 },
  foundSub: { color: '#4cffaa', fontSize: 18, marginTop: 4, fontWeight: '600' },
});