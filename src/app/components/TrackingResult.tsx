import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Play, 
  Pause,
  AlertTriangle,
  TrendingDown,
  Timer,
  Square,
  ArrowLeftRight,
  Activity,
  MapPin,
  BarChart3
} from 'lucide-react';

interface RiskIndicator {
  type: 'sudden_brake' | 'ttc_risk' | 'stop' | 'lane_change';
  label: string;
  icon: React.ElementType;
  severity: 'high' | 'medium' | 'low';
  time: string;
}

export function TrackingResult() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(120); // 2 minutes mock duration

  const trackingData = JSON.parse(localStorage.getItem('trackingData') || '{}');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && currentTime < duration) {
      interval = setInterval(() => {
        setCurrentTime(prev => Math.min(prev + 1, duration));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTime, duration]);

  // Mock risk indicators
  const riskIndicators: RiskIndicator[] = [
    { type: 'sudden_brake', label: '급감속', icon: TrendingDown, severity: 'high', time: '00:23' },
    { type: 'ttc_risk', label: 'TTC 위험', icon: AlertTriangle, severity: 'high', time: '00:45' },
    { type: 'stop', label: '정지', icon: Square, severity: 'medium', time: '01:12' },
    { type: 'lane_change', label: '횡이동', icon: ArrowLeftRight, severity: 'medium', time: '01:38' },
  ];

  // Mock congestion zones
  const congestionZones = [
    { location: '15.2 km - 15.8 km', severity: 'high', probability: 85 },
    { location: '22.5 km - 23.1 km', severity: 'medium', probability: 62 },
  ];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getSeverityColor = (severity: string) => {
    if (severity === 'high') return 'text-red-400 bg-red-500/10';
    if (severity === 'medium') return 'text-orange-400 bg-orange-500/10';
    return 'text-yellow-400 bg-yellow-500/10';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl text-white">추적 결과</h1>
        <p className="text-slate-400 mt-1">
          {trackingData.selectedVehicles?.length || 0}개 대상 추적
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Video Player with Overlay */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 bg-slate-800 rounded-xl border border-slate-700 overflow-hidden"
        >
          <div className="bg-slate-900 p-4 border-b border-slate-700">
            <h2 className="text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-400" />
              추적 오버레이
            </h2>
          </div>
          
          {/* Video Display */}
          <div className="aspect-video bg-slate-900 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center space-y-2">
                <Activity className="w-16 h-16 text-slate-600 mx-auto" />
                <p className="text-slate-500">추적 영상</p>
              </div>
            </div>

            {/* Simulated Bounding Boxes */}
            <motion.div
              animate={{ 
                x: [100, 300, 500, 300, 100],
                y: [150, 200, 150, 100, 150]
              }}
              transition={{ 
                duration: 10, 
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute w-24 h-16 border-2 border-blue-500 rounded"
            >
              <div className="absolute -top-6 left-0 bg-blue-500 px-2 py-1 rounded text-xs text-white">
                #1
              </div>
            </motion.div>

            <motion.div
              animate={{ 
                x: [200, 400, 600, 400, 200],
                y: [250, 300, 250, 200, 250]
              }}
              transition={{ 
                duration: 12, 
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute w-24 h-16 border-2 border-green-500 rounded"
            >
              <div className="absolute -top-6 left-0 bg-green-500 px-2 py-1 rounded text-xs text-white">
                #2
              </div>
            </motion.div>

            {/* Status Indicators */}
            <div className="absolute top-4 left-4 space-y-2">
              <div className="bg-blue-500/80 backdrop-blur px-3 py-1 rounded text-sm text-white">
                주행 중
              </div>
              <div className="bg-green-500/80 backdrop-blur px-3 py-1 rounded text-sm text-white">
                정상 속도
              </div>
            </div>
          </div>

          {/* Video Controls */}
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 text-white" />
                ) : (
                  <Play className="w-5 h-5 text-white" />
                )}
              </button>
              <div className="flex-1">
                <input
                  type="range"
                  min="0"
                  max={duration}
                  value={currentTime}
                  onChange={(e) => setCurrentTime(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <span className="text-sm text-slate-400">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Risk Evidence Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          {/* Risk Indicators */}
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
            <h2 className="text-white mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              위험 근거
            </h2>
            <div className="space-y-3">
              {riskIndicators.map((indicator, idx) => {
                const Icon = indicator.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + idx * 0.1 }}
                    className={`${getSeverityColor(indicator.severity)} p-3 rounded-lg flex items-center gap-3`}
                  >
                    <Icon className="w-5 h-5" />
                    <div className="flex-1">
                      <p className="text-sm">{indicator.label}</p>
                      <p className="text-xs opacity-70">{indicator.time}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Congestion Zones */}
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
            <h2 className="text-white mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-orange-400" />
              위험 구간
            </h2>
            <div className="space-y-3">
              {congestionZones.map((zone, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + idx * 0.1 }}
                  className="bg-slate-900 p-4 rounded-lg border border-slate-700"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white text-sm">{zone.location}</span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      zone.severity === 'high' ? 'bg-red-500/20 text-red-400' : 'bg-orange-500/20 text-orange-400'
                    }`}>
                      {zone.severity === 'high' ? '높음' : '중간'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${zone.probability}%` }}
                        transition={{ delay: 0.8 + idx * 0.1, duration: 0.5 }}
                        className={zone.severity === 'high' ? 'h-full bg-red-500' : 'h-full bg-orange-500'}
                      />
                    </div>
                    <span className="text-xs text-slate-400">{zone.probability}%</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Traffic Flow Indicator */}
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
            <h2 className="text-white mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-purple-400" />
              정체 징후
            </h2>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-400">평균 속도</span>
                  <span className="text-white">45 km/h</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '45%' }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="h-full bg-orange-500"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-400">교통 밀도</span>
                  <span className="text-white">높음</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '78%' }}
                    transition={{ delay: 1.2, duration: 0.5 }}
                    className="h-full bg-red-500"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-400">정체 확률</span>
                  <span className="text-white">62%</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '62%' }}
                    transition={{ delay: 1.4, duration: 0.5 }}
                    className="h-full bg-yellow-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}