import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Tabs, TabsList, TabsTrigger } from '../components/ui/Tabs';
import Button  from '../components/ui/Button';
import { RefreshCw, Clock, MapPin, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

import GlassBackground from '../components/dashboard/GlassBackground';
import QualityIndicator from '../components/dashboard/QualityIndicator';
import MetricCard from '../components/dashboard/getMetricColor';
import AlertBanner from '../components/dashboard/AlertBanner';
import HistoryChart from '../components/dashboard/HistoryChart';

// for test only
import {fakeMeasures, threshold} from '../data/Dummies';


export default function Dashboard() {
  const [selectedZone, setSelectedZone] = useState('');
  const [alerts, setAlerts] = useState([]);
  const [selectedPeriod, setSelectedPeriod] = useState('24h');
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [userLocation, setUserLocation] = useState(null);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  // Fetch latest measurements
  const { data: measurements = [], isLoading, refetch } = useQuery({
    queryKey: ['air-quality-measurements'],
    queryFn: () => fakeMeasures, //base44.entities.AirQualityMeasurement.list('-timestamp', 100),
    refetchInterval: 10000, // Refresh every 10 seconds
  });

  // Fetch alert thresholds
  const { data: thresholds = [] } = useQuery({
    queryKey: ['alert-thresholds'],
    queryFn: () => threshold //base44.entities.AlertThreshold.list(),
  });

  useEffect(() => {
    if (measurements.length > 0 && !selectedZone) {
      setSelectedZone(measurements[0].zone);
    }
  }, [measurements, selectedZone]);

  // Get latest measurement for selected zone
  const latestMeasurement = measurements.find(m => m.zone === selectedZone) || measurements[0];

  // Get historical data for selected zone
  const zoneHistory = measurements
    .filter(m => m.zone === selectedZone)
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

  // Filter by period
  const getFilteredHistory = () => {
    const now = new Date();
    let cutoffDate;
    
    switch(selectedPeriod) {
      case '24h':
        cutoffDate = new Date(now - 24 * 60 * 60 * 1000);
        break;
      case '7d':
        cutoffDate = new Date(now - 7 * 24 * 60 * 60 * 1000);
        break;
      case '30d':
        cutoffDate = new Date(now - 30 * 24 * 60 * 60 * 1000);
        break;
      default:
        cutoffDate = new Date(now - 24 * 60 * 60 * 1000);
    }
    
    return zoneHistory.filter(m => new Date(m.timestamp) >= cutoffDate);
  };

  // Check for threshold violations
  useEffect(() => {
    if (!latestMeasurement || !thresholds.length) return;

    const newAlerts = [];
    
    thresholds
      .filter(t => t.zone === selectedZone && t.is_active)
      .forEach(threshold => {
        const value = latestMeasurement[threshold.metric_type];
        if (value && value > threshold.threshold_value) {
          newAlerts.push({
            id: threshold.id,
            level: threshold.alert_level,
            title: `Seuil ${threshold.metric_type.toUpperCase()} dépassé`,
            message: `La valeur actuelle (${value.toFixed(1)}) dépasse le seuil de ${threshold.threshold_value} pour la zone ${threshold.zone}.`
          });
        }
      });

    setAlerts(newAlerts);
  }, [latestMeasurement, thresholds, selectedZone]);

  // Get unique zones
  const zones = [...new Set(measurements.map(m => m.zone))];

  const getUserLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('La géolocalisation n\'est pas supportée par votre navigateur'));
        return;
      }

      setIsGettingLocation(true);

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy
          };
          setUserLocation(location);
          setIsGettingLocation(false);
          resolve(location);
        },
        (error) => {
          setIsGettingLocation(false);
          let errorMessage = 'Impossible d\'obtenir votre position';
          
          switch(error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'Vous avez refusé l\'accès à votre position';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'Position indisponible';
              break;
            case error.TIMEOUT:
              errorMessage = 'Délai d\'attente dépassé';
              break;
          }
          
          reject(new Error(errorMessage));
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0
        }
      );
    });
  };

  const findNearestZone = (latitude, longitude) => {
    // Coordonnées approximatives des zones (à adapter selon vos besoins)
    const zoneCoordinates = {
      'Maroua Centre': { lat: 48.8566, lng: 2.3522 },
      'Garoua Roumdé': { lat: 45.7640, lng: 4.8357 },
      'Douala': { lat: 43.2965, lng: 5.3698 }
    };

    let nearestZone = null;
    let minDistance = Infinity;

    Object.entries(zoneCoordinates).forEach(([zone, coords]) => {
      // Calcul de la distance approximative (formule de Haversine simplifiée)
      const R = 6371; // Rayon de la Terre en km
      const dLat = (coords.lat - latitude) * Math.PI / 180;
      const dLng = (coords.lng - longitude) * Math.PI / 180;
      const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                Math.cos(latitude * Math.PI / 180) * Math.cos(coords.lat * Math.PI / 180) *
                Math.sin(dLng/2) * Math.sin(dLng/2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
      const distance = R * c;

      if (distance < minDistance) {
        minDistance = distance;
        nearestZone = zone;
      }
    });

    return { zone: nearestZone, distance: minDistance };
  };

  const handleRefresh = async () => {
    try {
      // Récupération de la géolocalisation
      const location = await getUserLocation();
      
      // Trouver la zone la plus proche
      const { zone, distance } = findNearestZone(location.latitude, location.longitude);
      
      if (zone) {
        setSelectedZone(zone);
        toast.success(
          `Position détectée : ${zone} (${distance.toFixed(1)} km)`,
          { duration: 4000 }
        );
      }

      // Actualiser les données
      await refetch();
      setLastUpdate(new Date());
    } catch (error) {
      toast.error(error.message);
      // Actualiser quand même les données même si la géolocalisation échoue
      await refetch();
      setLastUpdate(new Date());
    }
  };

  const dismissAlert = (alertId) => {
    setAlerts(alerts.filter(a => a.id !== alertId));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <GlassBackground quality="good" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!latestMeasurement) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <GlassBackground quality="good" />
        <div className="text-center bg-white/40 backdrop-blur-xl border-white/20 rounded-3xl p-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Aucune donnée disponible
          </h2>
          <p className="text-gray-600 mb-6">
            Les données de qualité de l'air seront affichées dès leur réception.
          </p>
          <Button onClick={handleRefresh} className="bg-emerald-500 hover:bg-emerald-600">
            <RefreshCw className="w-4 h-4 mr-2" />
            Actualiser
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      <GlassBackground quality={latestMeasurement.overall_quality} />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Qualité de l'air
              </h1>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>Dernière mise à jour : {lastUpdate.toLocaleTimeString('fr-FR')}</span>
                </div>
                {userLocation && (
                  <div className="flex items-center gap-2 text-xs text-emerald-600 bg-emerald-50/50 px-2 py-1 rounded-lg w-fit">
                    <MapPin className="w-3 h-3" />
                    <span>
                      Position détectée : {userLocation.latitude.toFixed(4)}°N, {userLocation.longitude.toFixed(4)}°E
                    </span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {zones.length > 1 && (
                <Tabs value={selectedZone} onValueChange={setSelectedZone}>
                  <TabsList className="bg-white/40 backdrop-blur-xl border-white/20">
                    {zones.map(zone => (
                      <TabsTrigger key={zone} value={zone} className="data-[state=active]:bg-white/60">
                        {zone}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              )}
              
              <Button
                onClick={handleRefresh}
                variant="outline"
                disabled={isGettingLocation}
                className="bg-white/40 backdrop-blur-xl border-white/20 hover:bg-white/60"
              >
                {isGettingLocation ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Localisation...
                  </>
                ) : (
                  <>
                    <MapPin className="w-4 h-4 mr-2" />
                    Actualiser
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Alerts */}
          <AlertBanner alerts={alerts} onDismiss={dismissAlert} />
        </motion.div>

        {/* Quality Indicator */}
        <div className="mb-8">
          <QualityIndicator
            quality={latestMeasurement.overall_quality}
            zone={selectedZone}
          />
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <MetricCard type="pm25" value={latestMeasurement.pm25} />
          <MetricCard type="co2" value={latestMeasurement.co2} />
          <MetricCard type="cov" value={latestMeasurement.cov} />
          <MetricCard type="temperature" value={latestMeasurement.temperature} />
          <MetricCard type="humidity" value={latestMeasurement.humidity} />
        </div>

        {/* History Section */}
        {zoneHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">
                Historique
              </h2>
              <Tabs value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <TabsList className="bg-white/40 backdrop-blur-xl border-white/20">
                  <TabsTrigger value="24h" className="data-[state=active]:bg-white/60">24h</TabsTrigger>
                  <TabsTrigger value="7d" className="data-[state=active]:bg-white/60">7j</TabsTrigger>
                  <TabsTrigger value="30d" className="data-[state=active]:bg-white/60">30j</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <HistoryChart data={getFilteredHistory()} metric="pm25" />
              <HistoryChart data={getFilteredHistory()} metric="co2" />
              <HistoryChart data={getFilteredHistory()} metric="cov" />
              <HistoryChart data={getFilteredHistory()} metric="temperature" />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}