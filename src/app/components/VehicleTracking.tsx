import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Upload, 
  Send, 
  CheckCircle2,
  Loader2,
  Video,
  FileVideo,
  AlertCircle,
  Monitor
} from 'lucide-react';

interface DetectedVehicle {
  id: string;
  thumbnail: string;
  confidence: number;
  timestamp: string;
}

export function VehicleTracking() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'auto' | 'manual'>('auto');
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [query, setQuery] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [detectedVehicles, setDetectedVehicles] = useState<DetectedVehicle[]>([]);
  const [selectedVehicles, setSelectedVehicles] = useState<string[]>([]);
  const [autoData, setAutoData] = useState<any>(null);

  useEffect(() => {
    // 자동 모드 데이터 확인
    const storedData = localStorage.getItem('autoTrackingData');
    if (storedData) {
      const data = JSON.parse(storedData);
      setAutoData(data);
      setMode('auto');
      
      // 자동 분석 시작
      setTimeout(() => {
        handleAutoAnalyze();
      }, 500);
    }
  }, []);

  const handleAutoAnalyze = () => {
    setIsAnalyzing(true);
    setDetectedVehicles([]);
    setSelectedVehicles([]);

    // 자동 Re-ID 분석
    setTimeout(() => {
      const mockVehicles: DetectedVehicle[] = [
        { id: '1', thumbnail: 'https://via.placeholder.com/200x150/ef4444/ffffff?text=Target+1', confidence: 96, timestamp: '00:08' },
        { id: '2', thumbnail: 'https://via.placeholder.com/200x150/f59e0b/ffffff?text=Target+2', confidence: 89, timestamp: '00:15' },
        { id: '3', thumbnail: 'https://via.placeholder.com/200x150/8b5cf6/ffffff?text=Target+3', confidence: 91, timestamp: '00:22' },
      ];
      setDetectedVehicles(mockVehicles);
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setVideoFile(e.target.files[0]);
    }
  };

  const handleManualAnalyze = () => {
    if (!videoFile || !query) return;

    setIsAnalyzing(true);
    setDetectedVehicles([]);
    setSelectedVehicles([]);

    setTimeout(() => {
      const mockVehicles: DetectedVehicle[] = [
        { id: '1', thumbnail: 'https://via.placeholder.com/200x150/3b82f6/ffffff?text=Vehicle+1', confidence: 95, timestamp: '00:15' },
        { id: '2', thumbnail: 'https://via.placeholder.com/200x150/10b981/ffffff?text=Vehicle+2', confidence: 88, timestamp: '00:32' },
        { id: '3', thumbnail: 'https://via.placeholder.com/200x150/f59e0b/ffffff?text=Vehicle+3', confidence: 92, timestamp: '01:05' },
        { id: '4', thumbnail: 'https://via.placeholder.com/200x150/8b5cf6/ffffff?text=Vehicle+4', confidence: 85, timestamp: '01:28' },
      ];
      setDetectedVehicles(mockVehicles);
      setIsAnalyzing(false);
    }, 2000);
  };

  const toggleVehicleSelection = (id: string) => {
    setSelectedVehicles(prev => 
      prev.includes(id) ? prev.filter(v => v !== id) : [...prev, id]
    );
  };

  const handleTrack = () => {
    if (selectedVehicles.length === 0) return;
    
    localStorage.setItem('trackingData', JSON.stringify({ 
      mode,
      autoData,
      videoFile: videoFile?.name, 
      query, 
      selectedVehicles 
    }));
    
    // 자동 데이터 정리
    localStorage.removeItem('autoTrackingData');
    
    navigate('/tracking-result');
  };

  const switchMode = (newMode: 'auto' | 'manual') => {
    setMode(newMode);
    setDetectedVehicles([]);
    setSelectedVehicles([]);
    setIsAnalyzing(false);
    if (newMode === 'manual') {
      localStorage.removeItem('autoTrackingData');
      setAutoData(null);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-white">차량 추적</h1>
          <p className="text-slate-400 mt-1">이벤트 자동 감지 및 수동 분석</p>
        </div>

        {/* Mode Selector */}
        <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
          <button
            onClick={() => switchMode('auto')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
              mode === 'auto' 
                ? 'bg-blue-600 text-white' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Monitor className="w-4 h-4" />
            자동
          </button>
          <button
            onClick={() => switchMode('manual')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
              mode === 'manual' 
                ? 'bg-purple-600 text-white' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Upload className="w-4 h-4" />
            수동
          </button>
        </div>
      </div>

      {/* Auto Mode */}
      {mode === 'auto' && autoData && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800 rounded-xl border border-blue-500/50 p-6"
        >
          <div className="flex items-start gap-4">
            <div className="bg-blue-500/10 p-3 rounded-lg">
              <AlertCircle className="w-8 h-8 text-blue-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-white text-xl mb-2">자동 이벤트 감지</h2>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-400">CCTV</p>
                  <p className="text-white">{autoData.cameraId}</p>
                </div>
                <div>
                  <p className="text-slate-400">위치</p>
                  <p className="text-white">{autoData.location}</p>
                </div>
                <div>
                  <p className="text-slate-400">이벤트</p>
                  <p className="text-white">{autoData.eventType}</p>
                </div>
                <div>
                  <p className="text-slate-400">시각</p>
                  <p className="text-white">{new Date(autoData.timestamp).toLocaleTimeString('ko-KR')}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {mode === 'auto' && !autoData && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800 rounded-xl border border-slate-700 p-12 text-center"
        >
          <Monitor className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <p className="text-white text-xl mb-2">이벤트 대기 중</p>
          <p className="text-slate-400">CCTV에서 이벤트 발생 시 자동으로 분석됩니다</p>
        </motion.div>
      )}

      {/* Manual Mode */}
      {mode === 'manual' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-800 rounded-xl border border-slate-700 p-6"
          >
            <h2 className="text-white mb-4 flex items-center gap-2">
              <Upload className="w-5 h-5 text-blue-400" />
              영상 업로드
            </h2>
            
            <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
              <input
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                className="hidden"
                id="video-upload"
              />
              <label htmlFor="video-upload" className="cursor-pointer">
                {videoFile ? (
                  <div className="space-y-3">
                    <FileVideo className="w-16 h-16 text-green-400 mx-auto" />
                    <p className="text-white">{videoFile.name}</p>
                    <p className="text-sm text-slate-400">{(videoFile.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Video className="w-16 h-16 text-slate-500 mx-auto" />
                    <p className="text-slate-400">영상 파일 선택</p>
                    <p className="text-sm text-slate-500">MP4, AVI, MOV</p>
                  </div>
                )}
              </label>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-slate-800 rounded-xl border border-slate-700 p-6"
          >
            <h2 className="text-white mb-4 flex items-center gap-2">
              <Send className="w-5 h-5 text-purple-400" />
              자연어 질의
            </h2>
            
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="예: 흰색 승용차&#10;예: 갓길 진입 차량&#10;예: 급감속 차량"
              className="w-full h-32 bg-slate-900 border border-slate-600 rounded-lg p-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            />

            <button
              onClick={handleManualAnalyze}
              disabled={!videoFile || !query || isAnalyzing}
              className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-slate-700 disabled:to-slate-700 disabled:cursor-not-allowed text-white py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  분석 중
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  분석 시작
                </>
              )}
            </button>
          </motion.div>
        </div>
      )}

      {/* Analysis Progress */}
      {isAnalyzing && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-800 rounded-xl border border-slate-700 p-12 text-center"
        >
          <Loader2 className="w-16 h-16 text-blue-400 animate-spin mx-auto mb-4" />
          <p className="text-white text-xl">Re-ID 분석 중</p>
          <p className="text-slate-400 mt-2">객체 추출 및 매칭</p>
        </motion.div>
      )}

      {/* Re-ID Results */}
      {detectedVehicles.length > 0 && !isAnalyzing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800 rounded-xl border border-slate-700 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-400" />
              검출 대상 (Re-ID)
            </h2>
            <p className="text-sm text-slate-400">{selectedVehicles.length}개 선택</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {detectedVehicles.map((vehicle) => {
              const isSelected = selectedVehicles.includes(vehicle.id);
              return (
                <motion.div
                  key={vehicle.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => toggleVehicleSelection(vehicle.id)}
                  className={`bg-slate-900 rounded-lg border-2 cursor-pointer transition-all ${
                    isSelected ? 'border-blue-500 shadow-lg shadow-blue-500/20' : 'border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <div className="relative">
                    <img 
                      src={vehicle.thumbnail} 
                      alt={`Vehicle ${vehicle.id}`}
                      className="w-full aspect-video object-cover rounded-t-lg"
                    />
                    {isSelected && (
                      <div className="absolute top-2 right-2 bg-blue-500 p-1 rounded-full">
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white text-sm">#{vehicle.id}</span>
                      <span className="text-xs text-slate-400">{vehicle.timestamp}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-500"
                          style={{ width: `${vehicle.confidence}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-400">{vehicle.confidence}%</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <button
            onClick={handleTrack}
            disabled={selectedVehicles.length === 0}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-slate-700 disabled:to-slate-700 disabled:cursor-not-allowed text-white py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5" />
            추적 시작
          </button>
        </motion.div>
      )}
    </div>
  );
}