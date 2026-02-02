import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  AlertTriangle, 
  Activity, 
  Car,
  Clock,
  TrendingUp,
  AlertOctagon,
  Radio,
  Maximize2
} from 'lucide-react';

interface CCTVFeed {
  id: string;
  location: string;
  status: 'normal' | 'warning' | 'danger';
  eventType?: string;
  detectedVehicles: number;
}

export function Dashboard() {
  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // 30분 주기 자동 갱신
  useEffect(() => {
    const updateInterval = setInterval(() => {
      setLastUpdate(new Date());
    }, 30 * 60 * 1000); // 30분
    return () => clearInterval(updateInterval);
  }, []);

  // Mock CCTV feeds
  const [cctvFeeds] = useState<CCTVFeed[]>([
    { id: 'A-12', location: '서울TG 15.2km', status: 'danger', eventType: '급감속', detectedVehicles: 24 },
    { id: 'B-05', location: '서울TG 15.8km', status: 'warning', eventType: 'TTC위험', detectedVehicles: 18 },
    { id: 'C-08', location: '서울TG 16.5km', status: 'normal', detectedVehicles: 32 },
    { id: 'A-15', location: '서울TG 17.2km', status: 'normal', detectedVehicles: 28 },
    { id: 'D-03', location: '서울TG 18.1km', status: 'warning', eventType: '정지차량', detectedVehicles: 15 },
    { id: 'B-12', location: '서울TG 19.3km', status: 'normal', detectedVehicles: 22 },
    { id: 'C-15', location: '서울TG 20.5km', status: 'normal', detectedVehicles: 26 },
    { id: 'A-22', location: '서울TG 21.8km', status: 'normal', detectedVehicles: 30 },
    { id: 'D-18', location: '서울TG 22.5km', status: 'warning', eventType: '정체징후', detectedVehicles: 42 },
  ]);

  const topAlerts = cctvFeeds
    .filter(feed => feed.status !== 'normal')
    .map((feed, idx) => ({
      id: idx + 1,
      camera: feed.id,
      location: feed.location,
      event: feed.eventType || '이벤트',
      severity: feed.status === 'danger' ? 'high' : 'medium',
      time: new Date(Date.now() - Math.random() * 300000).toLocaleTimeString('ko-KR')
    }))
    .slice(0, 5);

  const roiData = [
    { roi: '1차로', rate: 85 },
    { roi: '2차로', rate: 45 },
    { roi: '3차로', rate: 62 },
    { roi: '갓길', rate: 92 },
    { roi: '합류부', rate: 78 },
  ];

  const getHeatmapColor = (rate: number) => {
    if (rate >= 80) return 'bg-red-500';
    if (rate >= 60) return 'bg-orange-500';
    if (rate >= 40) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getSeverityColor = (severity: string) => {
    if (severity === 'high') return 'bg-red-500';
    if (severity === 'medium') return 'bg-orange-500';
    return 'bg-yellow-500';
  };

  const getStatusBorder = (status: string) => {
    if (status === 'danger') return 'border-red-500';
    if (status === 'warning') return 'border-orange-500';
    return 'border-slate-700';
  };

  const handleCCTVClick = (feed: CCTVFeed) => {
    if (feed.status !== 'normal') {
      // 이벤트 발생 시 자동으로 차량 추적으로 이동
      localStorage.setItem('autoTrackingData', JSON.stringify({
        cameraId: feed.id,
        location: feed.location,
        eventType: feed.eventType,
        timestamp: new Date().toISOString()
      }));
      navigate('/vehicle-tracking');
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-white">실시간 모니터링</h1>
          <p className="text-slate-400 mt-1">마지막 업데이트: {lastUpdate.toLocaleTimeString('ko-KR')}</p>
        </div>
        <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-lg">
          <Clock className="w-5 h-5 text-blue-400" />
          <span className="text-white">{time.toLocaleTimeString('ko-KR')}</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-800 p-6 rounded-xl border border-slate-700"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">활성 CCTV</p>
              <p className="text-3xl text-white mt-2">{cctvFeeds.length}</p>
            </div>
            <div className="bg-blue-500/10 p-3 rounded-lg">
              <Radio className="w-8 h-8 text-blue-400" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-800 p-6 rounded-xl border border-slate-700"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">감지 차량</p>
              <p className="text-3xl text-white mt-2">
                {cctvFeeds.reduce((sum, feed) => sum + feed.detectedVehicles, 0)}
              </p>
            </div>
            <div className="bg-green-500/10 p-3 rounded-lg">
              <Car className="w-8 h-8 text-green-400" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-slate-800 p-6 rounded-xl border border-slate-700"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">위험 이벤트</p>
              <p className="text-3xl text-white mt-2">
                {cctvFeeds.filter(f => f.status !== 'normal').length}
              </p>
            </div>
            <div className="bg-red-500/10 p-3 rounded-lg">
              <AlertOctagon className="w-8 h-8 text-red-400" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-slate-800 p-6 rounded-xl border border-slate-700"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">평균 속도</p>
              <p className="text-3xl text-white mt-2">87 km/h</p>
            </div>
            <div className="bg-purple-500/10 p-3 rounded-lg">
              <TrendingUp className="w-8 h-8 text-purple-400" />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CCTV Grid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 bg-slate-800 rounded-xl border border-slate-700 overflow-hidden"
        >
          <div className="bg-slate-900 p-4 border-b border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-400" />
              <h2 className="text-white">CCTV 스트리밍</h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-sm text-slate-400">LIVE</span>
            </div>
          </div>
          
          <div className="p-4 grid grid-cols-3 gap-3 max-h-[600px] overflow-y-auto">
            {cctvFeeds.map((feed, idx) => (
              <motion.div
                key={feed.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + idx * 0.05 }}
                onClick={() => handleCCTVClick(feed)}
                className={`bg-slate-900 rounded-lg border-2 ${getStatusBorder(feed.status)} overflow-hidden cursor-pointer hover:scale-105 transition-transform`}
              >
                <div className="aspect-video bg-slate-950 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Activity className="w-8 h-8 text-slate-700" />
                  </div>
                  
                  {/* Event Badge */}
                  {feed.eventType && (
                    <div className={`absolute top-2 right-2 ${
                      feed.status === 'danger' ? 'bg-red-500' : 'bg-orange-500'
                    } px-2 py-1 rounded text-xs text-white flex items-center gap-1`}>
                      <AlertTriangle className="w-3 h-3" />
                      {feed.eventType}
                    </div>
                  )}

                  {/* Vehicle Count */}
                  <div className="absolute bottom-2 left-2 bg-slate-800/80 backdrop-blur px-2 py-1 rounded text-xs text-white flex items-center gap-1">
                    <Car className="w-3 h-3" />
                    {feed.detectedVehicles}
                  </div>

                  {/* Maximize Icon */}
                  <div className="absolute bottom-2 right-2 bg-slate-800/80 backdrop-blur p-1 rounded">
                    <Maximize2 className="w-3 h-3 text-white" />
                  </div>
                </div>
                
                <div className="p-2 bg-slate-900">
                  <p className="text-white text-xs font-medium">{feed.id}</p>
                  <p className="text-slate-400 text-xs">{feed.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Top-K Alerts Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden"
        >
          <div className="bg-slate-900 p-4 border-b border-slate-700">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <h2 className="text-white">우선 확인 대상</h2>
            </div>
          </div>
          <div className="p-4 space-y-3 max-h-[500px] overflow-y-auto">
            {topAlerts.length > 0 ? topAlerts.map((alert, idx) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + idx * 0.1 }}
                onClick={() => handleCCTVClick(cctvFeeds.find(f => f.id === alert.camera)!)}
                className="bg-slate-900 p-4 rounded-lg border border-slate-700 hover:border-blue-500 cursor-pointer transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className={`${getSeverityColor(alert.severity)} w-2 h-2 rounded-full mt-2`} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white text-sm">{alert.camera}</span>
                      <span className="text-xs text-slate-500">{alert.time}</span>
                    </div>
                    <p className="text-slate-400 text-xs">{alert.location}</p>
                    <p className="text-slate-300 text-sm mt-1">{alert.event}</p>
                  </div>
                </div>
              </motion.div>
            )) : (
              <div className="text-center py-8 text-slate-500">
                <p>현재 이벤트 없음</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* ROI Risk Heatmap */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-slate-800 rounded-xl border border-slate-700 p-6"
      >
        <h2 className="text-white mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-orange-400" />
          ROI 위험도
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {roiData.map((roi, idx) => (
            <motion.div
              key={roi.roi}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + idx * 0.1 }}
              className="bg-slate-900 p-4 rounded-lg border border-slate-700"
            >
              <p className="text-slate-400 text-sm mb-3">{roi.roi}</p>
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${roi.rate}%` }}
                      transition={{ delay: 1 + idx * 0.1, duration: 0.5 }}
                      className={`h-full ${getHeatmapColor(roi.rate)}`}
                    />
                  </div>
                </div>
                <span className="text-white text-sm">{roi.rate}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}