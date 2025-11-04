import React, { useState, useEffect } from 'react';
import { AlertTriangle, Phone, MapPin, Clock, User, Activity, TrendingUp, Shield, Bell, Play, Pause, Volume2, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const WomenSafetyDashboard = () => {
  const [activeView, setActiveView] = useState('monitoring');
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      callId: 'CALL-2025-001',
      timestamp: '2025-11-04 14:23:45',
      riskLevel: 'high',
      caller: '+91-9876543210',
      location: 'MG Road, Sector 5',
      status: 'active',
      keywords: ['help', 'danger', 'following me'],
      transcript: 'Please help me, someone is following me near MG Road...',
      audioUrl: '#',
      sentimentScore: 0.89,
      backgroundNoise: 'High distress detected'
    },
    {
      id: 2,
      callId: 'CALL-2025-002',
      timestamp: '2025-11-04 14:18:12',
      riskLevel: 'medium',
      caller: '+91-9876543211',
      location: 'Park Street, Zone 3',
      status: 'acknowledged',
      keywords: ['scared', 'alone'],
      transcript: 'I am feeling scared, walking alone in a dark area...',
      audioUrl: '#',
      sentimentScore: 0.65,
      backgroundNoise: 'Normal'
    },
    {
      id: 3,
      callId: 'CALL-2025-003',
      timestamp: '2025-11-04 14:10:33',
      riskLevel: 'low',
      caller: '+91-9876543212',
      location: 'Main Market',
      status: 'resolved',
      keywords: ['lost', 'need directions'],
      transcript: 'I am lost, can you help me with directions...',
      audioUrl: '#',
      sentimentScore: 0.32,
      backgroundNoise: 'Normal'
    }
  ]);

  const [stats, setStats] = useState({
    totalCalls: 247,
    highRisk: 12,
    mediumRisk: 34,
    lowRisk: 201,
    activeAlerts: 3,
    responseTime: '2.3 min'
  });

  const [selectedAlert, setSelectedAlert] = useState(null);

  const getRiskColor = (level) => {
    switch(level) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'bg-red-500';
      case 'acknowledged': return 'bg-yellow-500';
      case 'resolved': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const handleAcknowledge = (alertId) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, status: 'acknowledged' } : alert
    ));
  };

  const handleResolve = (alertId) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, status: 'resolved' } : alert
    ));
  };

  const MonitoringDashboard = () => (
    <div className="min-h-screen bg-gray-50 p-6 pt-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Shield className="text-blue-600" size={36} />
            Women Safety Monitoring System
          </h1>
          <p className="text-gray-600 mt-1">Real-time call analysis and threat detection</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-5 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Total Calls Today</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalCalls}</p>
              </div>
              <Phone className="text-blue-500" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-5 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">High Risk Alerts</p>
                <p className="text-3xl font-bold text-red-600 mt-1">{stats.highRisk}</p>
              </div>
              <AlertTriangle className="text-red-500" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-5 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Medium Risk</p>
                <p className="text-3xl font-bold text-orange-600 mt-1">{stats.mediumRisk}</p>
              </div>
              <AlertCircle className="text-orange-500" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-5 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Active Monitoring</p>
                <p className="text-3xl font-bold text-green-600 mt-1">{stats.activeAlerts}</p>
              </div>
              <Activity className="text-green-500" size={32} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-5 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Analysis Pipeline Status</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">Call Reception</p>
                <p className="text-xs text-gray-600">Active</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">Speech-to-Text</p>
                <p className="text-xs text-gray-600">Processing</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">AI Analysis</p>
                <p className="text-xs text-gray-600">Running</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">Alert System</p>
                <p className="text-xs text-gray-600">Ready</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="p-5 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Call Analysis</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {alerts.map((alert) => (
              <div key={alert.id} className="p-5 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${getRiskColor(alert.riskLevel)} border`}>
                      {alert.riskLevel} Risk
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-gray-900">{alert.callId}</span>
                        <span className={`w-2 h-2 rounded-full ${getStatusColor(alert.status)}`}></span>
                        <span className="text-xs text-gray-600 capitalize">{alert.status}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm mb-2">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Phone size={14} />
                          <span>{alert.caller}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock size={14} />
                          <span>{alert.timestamp}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin size={14} />
                          <span>{alert.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Activity size={14} />
                          <span>Sentiment: {(alert.sentimentScore * 100).toFixed(0)}%</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{alert.transcript}</p>
                      <div className="flex flex-wrap gap-2">
                        {alert.keywords.map((keyword, idx) => (
                          <span key={idx} className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedAlert(alert)}
                    className="ml-4 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const PoliceDashboard = () => {
    const activeAlerts = alerts.filter(a => a.status === 'active' || a.status === 'acknowledged');
    
    return (
      <div className="min-h-screen bg-gray-900 p-6 pt-20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Bell className="text-red-500" size={36} />
              Police Emergency Dashboard
            </h1>
            <p className="text-gray-400 mt-1">Women Safety Alert System</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-red-900 border border-red-700 rounded-lg shadow-lg p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-red-200 font-medium">Critical Alerts</p>
                  <p className="text-4xl font-bold text-white mt-1">
                    {alerts.filter(a => a.riskLevel === 'high' && a.status !== 'resolved').length}
                  </p>
                </div>
                <AlertTriangle className="text-red-400" size={40} />
              </div>
            </div>

            <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 font-medium">Avg Response Time</p>
                  <p className="text-4xl font-bold text-white mt-1">{stats.responseTime}</p>
                </div>
                <Clock className="text-blue-400" size={40} />
              </div>
            </div>

            <div className="bg-green-900 border border-green-700 rounded-lg shadow-lg p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-200 font-medium">Resolved Today</p>
                  <p className="text-4xl font-bold text-white mt-1">
                    {alerts.filter(a => a.status === 'resolved').length}
                  </p>
                </div>
                <CheckCircle className="text-green-400" size={40} />
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg shadow-lg mb-6">
            <div className="p-5 border-b border-gray-700 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                Active Emergency Alerts
              </h2>
            </div>
            <div className="divide-y divide-gray-700">
              {activeAlerts.length > 0 ? activeAlerts.map((alert) => (
                <div key={alert.id} className="p-5 hover:bg-gray-750 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`px-4 py-2 rounded-lg text-sm font-bold uppercase ${
                        alert.riskLevel === 'high' ? 'bg-red-600 text-white' : 'bg-orange-600 text-white'
                      }`}>
                        {alert.riskLevel === 'high' ? '🚨 CRITICAL' : '⚠️ WARNING'}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="font-bold text-white text-lg">{alert.callId}</span>
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            alert.status === 'active' ? 'bg-red-500 text-white' : 'bg-yellow-500 text-black'
                          }`}>
                            {alert.status === 'active' ? 'NEEDS RESPONSE' : 'ACKNOWLEDGED'}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div className="flex items-center gap-2 text-gray-300">
                            <Phone size={16} className="text-blue-400" />
                            <span className="font-semibold">{alert.caller}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-300">
                            <Clock size={16} className="text-blue-400" />
                            <span>{alert.timestamp}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-300 col-span-2">
                            <MapPin size={16} className="text-red-400" />
                            <span className="font-semibold text-white">{alert.location}</span>
                          </div>
                        </div>

                        <div className="bg-gray-900 p-3 rounded mb-3">
                          <p className="text-sm font-medium text-gray-300 mb-1">Call Transcript:</p>
                          <p className="text-white">{alert.transcript}</p>
                        </div>

                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-xs text-gray-400">Detected Keywords:</span>
                          <div className="flex flex-wrap gap-2">
                            {alert.keywords.map((keyword, idx) => (
                              <span key={idx} className="px-2 py-1 bg-red-600 text-white text-xs rounded font-semibold">
                                {keyword}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-gray-400">Distress Level: <span className="text-red-400 font-bold">{(alert.sentimentScore * 100).toFixed(0)}%</span></span>
                          <span className="text-gray-400">Audio Analysis: <span className="text-white">{alert.backgroundNoise}</span></span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-3 border-t border-gray-700">
                    <button className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition-colors">
                      <Volume2 size={16} />
                      Play Audio
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                      <MapPin size={16} />
                      View on Map
                    </button>
                    {alert.status === 'active' && (
                      <button 
                        onClick={() => handleAcknowledge(alert.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700 transition-colors font-semibold"
                      >
                        <AlertCircle size={16} />
                        ACKNOWLEDGE
                      </button>
                    )}
                    {alert.status === 'acknowledged' && (
                      <button 
                        onClick={() => handleResolve(alert.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors font-semibold"
                      >
                        <CheckCircle size={16} />
                        MARK RESOLVED
                      </button>
                    )}
                    <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors font-semibold ml-auto">
                      <Phone size={16} />
                      DISPATCH UNIT
                    </button>
                  </div>
                </div>
              )) : (
                <div className="p-8 text-center text-gray-400">
                  <CheckCircle size={48} className="mx-auto mb-3 text-green-500" />
                  <p className="text-lg">No active alerts. All clear.</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg shadow-lg">
            <div className="p-5 border-b border-gray-700">
              <h2 className="text-xl font-semibold text-white">Recently Resolved</h2>
            </div>
            <div className="divide-y divide-gray-700">
              {alerts.filter(a => a.status === 'resolved').map((alert) => (
                <div key={alert.id} className="p-4 hover:bg-gray-750 transition-colors opacity-60">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-white">{alert.callId}</span>
                      <span className="mx-3 text-gray-600">•</span>
                      <span className="text-gray-400">{alert.location}</span>
                      <span className="mx-3 text-gray-600">•</span>
                      <span className="text-gray-500">{alert.timestamp}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle size={18} className="text-green-500" />
                      <span className="text-green-400 text-sm font-semibold">Resolved</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="relative">
      {activeView === 'monitoring' ? <MonitoringDashboard /> : <PoliceDashboard />}
      
      <div className="fixed top-4 right-4 z-50 bg-white rounded-lg shadow-lg p-1 flex gap-1">
        <button
          onClick={() => setActiveView('monitoring')}
          className={`px-4 py-2 rounded text-sm font-semibold transition-colors ${
            activeView === 'monitoring' 
              ? 'bg-blue-600 text-white' 
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          Monitoring System
        </button>
        <button
          onClick={() => setActiveView('police')}
          className={`px-4 py-2 rounded text-sm font-semibold transition-colors ${
            activeView === 'police' 
              ? 'bg-red-600 text-white' 
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          Police Dashboard
        </button>
      </div>

      {selectedAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Call Details: {selectedAlert.callId}</h2>
                <button 
                  onClick={() => setSelectedAlert(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <XCircle size={24} />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className={`p-4 rounded-lg border ${getRiskColor(selectedAlert.riskLevel)}`}>
                <p className="font-semibold uppercase">{selectedAlert.riskLevel} Risk Alert</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Caller Number</p>
                  <p className="font-semibold">{selectedAlert.caller}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Timestamp</p>
                  <p className="font-semibold">{selectedAlert.timestamp}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-gray-600">Location</p>
                  <p className="font-semibold">{selectedAlert.location}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Full Transcript</p>
                <div className="bg-gray-50 p-4 rounded">
                  <p>{selectedAlert.transcript}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Analysis Results</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Sentiment Score:</span>
                    <span className="font-semibold">{(selectedAlert.sentimentScore * 100).toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Background Noise:</span>
                    <span className="font-semibold">{selectedAlert.backgroundNoise}</span>
                  </div>
                  <div>
                    <span className="block mb-2">Detected Keywords:</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedAlert.keywords.map((keyword, idx) => (
                        <span key={idx} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WomenSafetyDashboard;