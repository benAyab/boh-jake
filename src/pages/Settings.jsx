import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import  Card, { CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button  from '../components/ui/Button';
import Input from '../components/ui/Input';
import Label from '../components/ui/Label';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../components/ui/select';
import  Switch from '../components/ui/Switch';
import { Plus, Trash2, Save } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassBackground from '../components/dashboard/GlassBackground';
import { toast } from 'sonner';

// For test purpose ONLY
import {fakeMeasures, threshold as fakeThresholds} from '../data/Dummies';

export default function Settings() {
  const queryClient = useQueryClient();

  const [newThreshold, setNewThreshold] = useState({
    zone: '',
    metric_type: 'pm25',
    threshold_value: 0,
    alert_level: 'warning',
    is_active: true
  });

  const { data: thresholds = [], isLoading } = useQuery({
    queryKey: ['alert-thresholds'],
    queryFn: () => fakeThresholds,
  });

  const { data: measurements = [] } = useQuery({
    queryKey: ['air-quality-measurements'],
    queryFn: () => fakeMeasures,
  });

  const createMutation = useMutation({
    mutationFn: (data) => fakeThresholds.push(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['alert-thresholds']);
      setNewThreshold({
        zone: '',
        metric_type: 'pm25',
        threshold_value: 0,
        alert_level: 'warning',
        is_active: true
      });
      toast.success('Seuil d\'alerte ajouté avec succès');
    },
    onError: () => {
      toast.error('Erreur lors de l\'ajout du seuil');
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => {},
    onSuccess: () => {
      queryClient.invalidateQueries(['alert-thresholds']);
      toast.success('Seuil d\'alerte mis à jour');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => {},
    onSuccess: () => {
      queryClient.invalidateQueries(['alert-thresholds']);
      toast.success('Seuil d\'alerte supprimé');
    },
  });

  const zones = [...new Set(measurements.map(m => m.zone))];

  const handleCreate = () => {
    if (!newThreshold.zone || newThreshold.threshold_value <= 0) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }
    createMutation.mutate(newThreshold);
  };

  const handleToggle = (threshold) => {
    updateMutation.mutate({
      id: threshold.id,
      data: { ...threshold, is_active: !threshold.is_active }
    });
  };

  const metricLabels = {
    pm25: 'PM2.5 (µg/m³)',
    co2: 'CO₂ (ppm)',
    cov: 'COV (ppb)'
  };

  const levelColors = {
    warning: 'bg-yellow-500/10 text-yellow-700 border-yellow-500/30',
    danger: 'bg-orange-500/10 text-orange-700 border-orange-500/30',
    critical: 'bg-red-500/10 text-red-700 border-red-500/30'
  };

  return (
    <div className="min-h-screen pb-20">
      <GlassBackground quality="good" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Paramètres
          </h1>
          <p className="text-gray-600">
            Configurez les seuils d'alerte pour votre surveillance de qualité de l'air
          </p>
        </motion.div>

        {/* Add New Threshold */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="mb-8 bg-white/40 backdrop-blur-xl border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Ajouter un seuil d'alerte
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <Label>Zone</Label>
                  <Select value={newThreshold.zone} onValueChange={(value) => setNewThreshold({...newThreshold, zone: value})}>
                    <SelectTrigger className="bg-white/60">
                      <SelectValue placeholder="Sélectionner une zone" />
                    </SelectTrigger>
                    <SelectContent>
                      {zones.map(zone => (
                        <SelectItem key={zone} value={zone}>{zone}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Métrique</Label>
                  <Select value={newThreshold.metric_type} onValueChange={(value) => setNewThreshold({...newThreshold, metric_type: value})}>
                    <SelectTrigger className="bg-white/60">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pm25">PM2.5</SelectItem>
                      <SelectItem value="co2">CO₂</SelectItem>
                      <SelectItem value="cov">COV</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Valeur seuil</Label>
                  <Input
                    type="number"
                    value={newThreshold.threshold_value}
                    onChange={(e) => setNewThreshold({...newThreshold, threshold_value: parseFloat(e.target.value)})}
                    className="bg-white/60"
                    placeholder="0"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Niveau d'alerte</Label>
                  <Select value={newThreshold.alert_level} onValueChange={(value) => setNewThreshold({...newThreshold, alert_level: value})}>
                    <SelectTrigger className="bg-white/60">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="warning">Avertissement</SelectItem>
                      <SelectItem value="danger">Danger</SelectItem>
                      <SelectItem value="critical">Critique</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button onClick={handleCreate} disabled={createMutation.isPending} className="w-full bg-emerald-500 hover:bg-emerald-600">
                <Save className="w-4 h-4 mr-2" />
                Enregistrer le seuil
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Existing Thresholds */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-white/40 backdrop-blur-xl border-white/20">
            <CardHeader>
              <CardTitle>Seuils d'alerte configurés</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-8 text-gray-600">Chargement...</div>
              ) : thresholds.length === 0 ? (
                <div className="text-center py-8 text-gray-600">
                  Aucun seuil configuré. Ajoutez-en un ci-dessus.
                </div>
              ) : (
                <div className="space-y-3">
                  {thresholds.map((threshold) => (
                    <motion.div
                      key={threshold.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`border-2 rounded-xl p-4 ${levelColors[threshold.alert_level]}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-semibold text-gray-900">
                              {threshold.zone}
                            </span>
                            <span className="text-sm text-gray-600">
                              {metricLabels[threshold.metric_type]}
                            </span>
                          </div>
                          <p className="text-sm text-gray-700">
                            Seuil: <span className="font-semibold">{threshold.threshold_value}</span>
                            {' • '}
                            Niveau: <span className="font-semibold capitalize">{threshold.alert_level}</span>
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            <Switch
                              checked={threshold.is_active}
                              onCheckedChange={() => handleToggle(threshold)}
                            />
                            <span className="text-sm text-gray-600">
                              {threshold.is_active ? 'Actif' : 'Inactif'}
                            </span>
                          </div>
                          
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteMutation.mutate(threshold.id)}
                            className="hover:bg-red-500/10"
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}