'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { 
  Heart, 
  Activity, 
  Droplets, 
  Thermometer,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Clock,
  Zap,
  Brain,
  Stethoscope,
  Monitor,
  Bell
} from 'lucide-react'

interface VitalSign {
  value: number
  unit: string
  status: 'normal' | 'warning' | 'critical'
  trend: 'up' | 'down' | 'stable'
  timestamp: string
}

interface PatientVitals {
  patientId: string
  patientName: string
  age: number
  ward: string
  bedNumber: string
  heartRate: VitalSign
  spo2: VitalSign
  bloodPressure: {
    systolic: VitalSign
    diastolic: VitalSign
  }
  temperature: VitalSign
  respirationRate: VitalSign
  ecg: {
    rhythm: string
    hr: number
    abnormalities: string[]
  }
  alertLevel: 'low' | 'medium' | 'high'
  lastUpdate: string
}

export default function PatientMonitoringDashboard() {
  const [patients, setPatients] = useState<PatientVitals[]>([
    {
      patientId: 'P001',
      patientName: 'Mr. Sharma',
      age: 68,
      ward: 'ICU',
      bedNumber: 'ICU-Bed-14',
      heartRate: { value: 78, unit: 'bpm', status: 'normal', trend: 'stable', timestamp: new Date().toISOString() },
      spo2: { value: 97, unit: '%', status: 'normal', trend: 'stable', timestamp: new Date().toISOString() },
      bloodPressure: {
        systolic: { value: 128, unit: 'mmHg', status: 'normal', trend: 'up', timestamp: new Date().toISOString() },
        diastolic: { value: 82, unit: 'mmHg', status: 'normal', trend: 'up', timestamp: new Date().toISOString() }
      },
      temperature: { value: 37.2, unit: '°C', status: 'normal', trend: 'stable', timestamp: new Date().toISOString() },
      respirationRate: { value: 16, unit: 'breaths/min', status: 'normal', trend: 'stable', timestamp: new Date().toISOString() },
      ecg: {
        rhythm: 'Sinus Rhythm',
        hr: 78,
        abnormalities: []
      },
      alertLevel: 'low',
      lastUpdate: new Date().toISOString()
    },
    {
      patientId: 'P002',
      patientName: 'Mrs. Verma',
      age: 45,
      ward: 'Ward-A',
      bedNumber: 'A-204',
      heartRate: { value: 72, unit: 'bpm', status: 'normal', trend: 'stable', timestamp: new Date().toISOString() },
      spo2: { value: 98, unit: '%', status: 'normal', trend: 'stable', timestamp: new Date().toISOString() },
      bloodPressure: {
        systolic: { value: 120, unit: 'mmHg', status: 'normal', trend: 'stable', timestamp: new Date().toISOString() },
        diastolic: { value: 80, unit: 'mmHg', status: 'normal', trend: 'stable', timestamp: new Date().toISOString() }
      },
      temperature: { value: 36.8, unit: '°C', status: 'normal', trend: 'stable', timestamp: new Date().toISOString() },
      respirationRate: { value: 14, unit: 'breaths/min', status: 'normal', trend: 'stable', timestamp: new Date().toISOString() },
      ecg: {
        rhythm: 'Sinus Rhythm',
        hr: 72,
        abnormalities: []
      },
      alertLevel: 'low',
      lastUpdate: new Date().toISOString()
    },
    {
      patientId: 'P003',
      patientName: 'Mr. Patel',
      age: 72,
      ward: 'ICU',
      bedNumber: 'ICU-Bed-08',
      heartRate: { value: 92, unit: 'bpm', status: 'warning', trend: 'up', timestamp: new Date().toISOString() },
      spo2: { value: 89, unit: '%', status: 'critical', trend: 'down', timestamp: new Date().toISOString() },
      bloodPressure: {
        systolic: { value: 145, unit: 'mmHg', status: 'warning', trend: 'up', timestamp: new Date().toISOString() },
        diastolic: { value: 95, unit: 'mmHg', status: 'warning', trend: 'up', timestamp: new Date().toISOString() }
      },
      temperature: { value: 38.1, unit: '°C', status: 'warning', trend: 'up', timestamp: new Date().toISOString() },
      respirationRate: { value: 22, unit: 'breaths/min', status: 'warning', trend: 'up', timestamp: new Date().toISOString() },
      ecg: {
        rhythm: 'Sinus Tachycardia',
        hr: 92,
        abnormalities: ['Tachycardia', 'Possible Atrial Enlargement']
      },
      alertLevel: 'high',
      lastUpdate: new Date().toISOString()
    }
  ])

  const [selectedPatient, setSelectedPatient] = useState<PatientVitals | null>(null)
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date())
      
      // Simulate real-time vital signs updates
      setPatients(prevPatients => 
        prevPatients.map(patient => ({
          ...patient,
          heartRate: {
            ...patient.heartRate,
            value: patient.heartRate.value + (Math.random() - 0.5) * 4,
            timestamp: new Date().toISOString()
          },
          spo2: {
            ...patient.spo2,
            value: Math.max(85, Math.min(100, patient.spo2.value + (Math.random() - 0.5) * 2)),
            timestamp: new Date().toISOString()
          },
          temperature: {
            ...patient.temperature,
            value: patient.temperature.value + (Math.random() - 0.5) * 0.2,
            timestamp: new Date().toISOString()
          }
        }))
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'text-red-600 bg-red-50 border-red-200'
      case 'warning': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'normal': return 'text-green-600 bg-green-50 border-green-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getAlertLevelColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-3 w-3 text-red-500" />
      case 'down': return <TrendingDown className="h-3 w-3 text-blue-500" />
      default: return <div className="h-3 w-3 bg-gray-400 rounded-full" />
    }
  }

  const VitalSignCard = ({ title, value, unit, status, trend, icon }: any) => (
    <Card className={`border-l-4 ${status === 'critical' ? 'border-l-red-500' : status === 'warning' ? 'border-l-yellow-500' : 'border-l-green-500'}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {icon}
            <span className="text-sm font-medium text-gray-600">{title}</span>
          </div>
          <div className="flex items-center space-x-2">
            {getTrendIcon(trend)}
            <Badge className={getStatusColor(status)} variant="outline">
              {status}
            </Badge>
          </div>
        </div>
        <div className="mt-2">
          <span className="text-2xl font-bold">{value}</span>
          <span className="text-sm text-gray-500 ml-1">{unit}</span>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-red-600 to-pink-600 rounded-lg">
              <Monitor className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Patient Vital Signs Monitoring</h1>
              <p className="text-sm text-gray-600">Real-time IoT sensor data & AI-powered analysis</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant="outline" className="flex items-center space-x-1">
              <Activity className="h-3 w-3 text-green-500" />
              <span>Live Monitoring</span>
            </Badge>
            <span className="text-sm text-gray-500">
              Last updated: {lastUpdate.toLocaleTimeString()}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient List */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Stethoscope className="h-5 w-5 mr-2 text-blue-600" />
                Monitored Patients
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 max-h-96 overflow-y-auto">
              {patients.map((patient) => (
                <div
                  key={patient.patientId}
                  className={`p-3 border rounded-lg cursor-pointer transition-all ${
                    selectedPatient?.patientId === patient.patientId 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedPatient(patient)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-medium">{patient.patientName}</h4>
                      <p className="text-sm text-gray-600">
                        {patient.age} years • {patient.ward}
                      </p>
                      <p className="text-xs text-gray-500">{patient.bedNumber}</p>
                    </div>
                    <Badge className={getAlertLevelColor(patient.alertLevel)} variant="outline">
                      {patient.alertLevel}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center">
                      <Heart className="h-3 w-3 mr-1 text-red-500" />
                      <span>{patient.heartRate.value} bpm</span>
                    </div>
                    <div className="flex items-center">
                      <Activity className="h-3 w-3 mr-1 text-blue-500" />
                      <span>{patient.spo2.value}%</span>
                    </div>
                    <div className="flex items-center">
                      <Thermometer className="h-3 w-3 mr-1 text-orange-500" />
                      <span>{patient.temperature.value}°C</span>
                    </div>
                    <div className="flex items-center">
                      <Activity className="h-3 w-3 mr-1 text-green-500" />
                      <span>{patient.respirationRate.value}</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Detailed Patient View */}
        <div className="lg:col-span-2">
          {selectedPatient ? (
            <div className="space-y-4">
              {/* Patient Header */}
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center">
                        <Brain className="h-5 w-5 mr-2 text-purple-600" />
                        {selectedPatient.patientName} - Detailed Analysis
                      </CardTitle>
                      <p className="text-sm text-gray-600 mt-1">
                        {selectedPatient.age} years • {selectedPatient.ward} • {selectedPatient.bedNumber}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <Badge className={getAlertLevelColor(selectedPatient.alertLevel)} variant="outline">
                        {selectedPatient.alertLevel} alert level
                      </Badge>
                      <Button size="sm" variant="outline">
                        <Bell className="h-4 w-4 mr-1" />
                        Set Alert
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Vital Signs Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                <VitalSignCard
                  title="Heart Rate"
                  value={selectedPatient.heartRate.value.toFixed(0)}
                  unit={selectedPatient.heartRate.unit}
                  status={selectedPatient.heartRate.status}
                  trend={selectedPatient.heartRate.trend}
                  icon={<Heart className="h-4 w-4 text-red-500" />}
                />
                
                <VitalSignCard
                  title="SpO2"
                  value={selectedPatient.spo2.value.toFixed(0)}
                  unit={selectedPatient.spo2.unit}
                  status={selectedPatient.spo2.status}
                  trend={selectedPatient.spo2.trend}
                  icon={<Activity className="h-4 w-4 text-blue-500" />}
                />
                
                <VitalSignCard
                  title="Temperature"
                  value={selectedPatient.temperature.value.toFixed(1)}
                  unit={selectedPatient.temperature.unit}
                  status={selectedPatient.temperature.status}
                  trend={selectedPatient.temperature.trend}
                  icon={<Thermometer className="h-4 w-4 text-orange-500" />}
                />
                
                <VitalSignCard
                  title="Respiration Rate"
                  value={selectedPatient.respirationRate.value.toFixed(0)}
                  unit={selectedPatient.respirationRate.unit}
                  status={selectedPatient.respirationRate.status}
                  trend={selectedPatient.respirationRate.trend}
                  icon={<Activity className="h-4 w-4 text-green-500" />}
                />
                
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Zap className="h-4 w-4 text-purple-500" />
                      <span className="text-sm font-medium text-gray-600">Blood Pressure</span>
                    </div>
                    <div className="text-lg font-bold">
                      {selectedPatient.bloodPressure.systolic.value}/{selectedPatient.bloodPressure.diastolic.value}
                    </div>
                    <div className="text-xs text-gray-500">mmHg</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Activity className="h-4 w-4 text-red-500" />
                      <span className="text-sm font-medium text-gray-600">ECG Rhythm</span>
                    </div>
                    <div className="text-sm font-medium">{selectedPatient.ecg.rhythm}</div>
                    <div className="text-xs text-gray-500">HR: {selectedPatient.ecg.hr} bpm</div>
                  </CardContent>
                </Card>
              </div>

              {/* AI Analysis & Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Brain className="h-5 w-5 mr-2 text-purple-600" />
                    AI-Powered Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {selectedPatient.alertLevel === 'high' && (
                    <Alert className="border-red-200 bg-red-50">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      <AlertTitle className="text-red-800">Critical Alert</AlertTitle>
                      <AlertDescription className="text-red-700">
                        Multiple vital signs showing concerning trends. Immediate physician review recommended.
                      </AlertDescription>
                    </Alert>
                  )}
                  
                  <div>
                    <h4 className="font-medium mb-2">ECG Analysis</h4>
                    <div className="space-y-2">
                      {selectedPatient.ecg.abnormalities.length > 0 ? (
                        selectedPatient.ecg.abnormalities.map((abnormality, index) => (
                          <div key={index} className="flex items-center space-x-2 text-sm">
                            <AlertTriangle className="h-3 w-3 text-yellow-500" />
                            <span>{abnormality}</span>
                          </div>
                        ))
                      ) : (
                        <div className="flex items-center space-x-2 text-sm text-green-600">
                          <div className="h-3 w-3 bg-green-500 rounded-full"></div>
                          <span>No abnormalities detected</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Predictive Insights</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">ICU Transfer Risk:</span>
                        <div className="flex items-center mt-1">
                          <Progress value={selectedPatient.alertLevel === 'high' ? 85 : selectedPatient.alertLevel === 'medium' ? 45 : 15} className="flex-1 mr-2" />
                          <span>{selectedPatient.alertLevel === 'high' ? '85%' : selectedPatient.alertLevel === 'medium' ? '45%' : '15%'}</span>
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Deterioration Risk:</span>
                        <div className="flex items-center mt-1">
                          <Progress value={selectedPatient.alertLevel === 'high' ? 78 : selectedPatient.alertLevel === 'medium' ? 32 : 8} className="flex-1 mr-2" />
                          <span>{selectedPatient.alertLevel === 'high' ? '78%' : selectedPatient.alertLevel === 'medium' ? '32%' : '8%'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card className="flex items-center justify-center h-96">
              <div className="text-center">
                <Monitor className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-600">Select a Patient</h3>
                <p className="text-sm text-gray-500">Choose a patient from the list to view detailed vital signs</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}