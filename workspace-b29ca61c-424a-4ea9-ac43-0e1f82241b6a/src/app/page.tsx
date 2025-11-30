'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { 
  Activity, 
  Users, 
  BedDouble, 
  Calendar,
  AlertTriangle,
  TrendingUp,
  Heart,
  Zap,
  Clock,
  MapPin,
  Shield,
  Cpu,
  Database,
  Wifi,
  Radio,
  Monitor,
  Stethoscope,
  Brain
} from 'lucide-react'

import PatientMonitoring from '@/components/patient-monitoring'
import BedManagement from '@/components/bed-management'

interface HospitalMetrics {
  edQueue: number
  edWaitTime: number
  bedOccupancy: number
  totalBeds: number
  availableBeds: number
  orUtilization: number
  orActive: number
  orTotal: number
  icuOccupied: number
  icuTotal: number
  staffFatigueIndex: number
  nursingStaffOnDuty: number
  doctorsOnDuty: number
  averageWorkload: number
}

interface Alert {
  id: string
  type: 'critical' | 'warning' | 'info'
  title: string
  description: string
  time: string
  action?: string
}

interface Patient {
  id: string
  name: string
  age: number
  ward: string
  bedNumber: string
  condition: 'stable' | 'critical' | 'moderate'
  vitals: {
    heartRate: number
    spo2: number
    bloodPressure: string
    temperature: number
  }
  alertLevel: 'low' | 'medium' | 'high'
}

export default function SYNTHFLOWDashboard() {
  const [activeModule, setActiveModule] = useState('overview')

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'patients':
        return <PatientMonitoring />
      case 'beds':
        return <BedManagement />
      default:
        return <OverviewDashboard />
    }
  }

  if (activeModule !== 'overview') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="border-b bg-white">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                  <Activity className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900">SYNTHFLOW</h1>
              </div>
              
              <div className="flex space-x-2">
                <Button
                  variant={activeModule === 'overview' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setActiveModule('overview')}
                >
                  <Activity className="h-4 w-4 mr-2" />
                  Overview
                </Button>
                <Button
                  variant={activeModule === 'patients' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setActiveModule('patients')}
                >
                  <Monitor className="h-4 w-4 mr-2" />
                  Patients
                </Button>
                <Button
                  variant={activeModule === 'beds' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setActiveModule('beds')}
                >
                  <BedDouble className="h-4 w-4 mr-2" />
                  Beds
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {renderActiveModule()}
      </div>
    )
  }

  function OverviewDashboard() {
    const [metrics, setMetrics] = useState<HospitalMetrics>({
      edQueue: 28,
      edWaitTime: 34,
      bedOccupancy: 80.4,
      totalBeds: 500,
      availableBeds: 7,
      orUtilization: 72,
      orActive: 18,
      orTotal: 25,
      icuOccupied: 14,
      icuTotal: 15,
      staffFatigueIndex: 8.2,
      nursingStaffOnDuty: 85,
      doctorsOnDuty: 42,
      averageWorkload: 2.3
    })

    const [alerts, setAlerts] = useState<Alert[]>([
      {
        id: '1',
        type: 'critical',
        title: 'ICU Bed Crisis',
        description: 'Predicted 3 new ICU admissions in next 2 hours',
        time: '2 min ago',
        action: 'Activate surge protocols'
      },
      {
        id: '2',
        type: 'warning',
        title: 'OR #5 Running Behind Schedule',
        description: '45 minutes delay due to anesthesia complication',
        time: '5 min ago',
        action: 'Reschedule subsequent surgeries'
      },
      {
        id: '3',
        type: 'warning',
        title: 'Drug Shortage Alert',
        description: 'Remdesivir stock below 3 days supply',
        time: '12 min ago',
        action: 'Auto-purchase order submitted'
      }
    ])

    const [patients, setPatients] = useState<Patient[]>([
      {
        id: 'P001',
        name: 'Mr. Sharma',
        age: 68,
        ward: 'ICU',
        bedNumber: 'ICU-Bed-14',
        condition: 'critical',
        vitals: {
          heartRate: 78,
          spo2: 97,
          bloodPressure: '128/82',
          temperature: 37.2
        },
        alertLevel: 'low'
      },
      {
        id: 'P002',
        name: 'Mrs. Verma',
        age: 45,
        ward: 'Ward-A',
        bedNumber: 'A-204',
        condition: 'stable',
        vitals: {
          heartRate: 72,
          spo2: 98,
          bloodPressure: '120/80',
          temperature: 36.8
        },
        alertLevel: 'low'
      },
      {
        id: 'P003',
        name: 'Mr. Patel',
        age: 72,
        ward: 'ICU',
        bedNumber: 'ICU-Bed-08',
        condition: 'critical',
        vitals: {
          heartRate: 92,
          spo2: 89,
          bloodPressure: '145/95',
          temperature: 38.1
        },
        alertLevel: 'high'
      }
    ])

    const [lastUpdate, setLastUpdate] = useState(new Date())

    useEffect(() => {
      const interval = setInterval(() => {
        setLastUpdate(new Date())
        
        // Simulate real-time updates
        setMetrics(prev => ({
          ...prev,
          edQueue: Math.max(0, prev.edQueue + (Math.random() > 0.5 ? 1 : -1)),
          edWaitTime: Math.max(0, prev.edWaitTime + (Math.random() - 0.5) * 2),
          bedOccupancy: Math.min(100, Math.max(0, prev.bedOccupancy + (Math.random() - 0.5) * 0.5)),
        }))
      }, 5000)

      return () => clearInterval(interval)
    }, [])

    const getAlertColor = (type: string) => {
      switch (type) {
        case 'critical': return 'bg-red-500'
        case 'warning': return 'bg-yellow-500'
        case 'info': return 'bg-blue-500'
        default: return 'bg-gray-500'
      }
    }

    const getConditionColor = (condition: string) => {
      switch (condition) {
        case 'critical': return 'text-red-600 bg-red-50'
        case 'moderate': return 'text-yellow-600 bg-yellow-50'
        case 'stable': return 'text-green-600 bg-green-50'
        default: return 'text-gray-600 bg-gray-50'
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

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                <Activity className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">SYNTHFLOW</h1>
                <p className="text-sm text-gray-600">AI-Powered Hospital Workflow Optimization</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="flex items-center space-x-1">
                <Radio className="h-3 w-3 text-green-500" />
                <span>Live</span>
              </Badge>
              <span className="text-sm text-gray-500">
                Last updated: {lastUpdate.toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="relative overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Users className="h-4 w-4 mr-2 text-blue-600" />
                Emergency Department
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{metrics.edQueue} patients</div>
              <p className="text-xs text-gray-600">Wait: {metrics.edWaitTime.toFixed(0)} min avg</p>
              <Progress value={(metrics.edQueue / 50) * 100} className="mt-2 h-2" />
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <BedDouble className="h-4 w-4 mr-2 text-green-600" />
                Bed Occupancy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{metrics.bedOccupancy.toFixed(1)}%</div>
              <p className="text-xs text-gray-600">{metrics.availableBeds} beds available</p>
              <Progress value={metrics.bedOccupancy} className="mt-2 h-2" />
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-purple-600" />
                Operating Rooms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{metrics.orUtilization}%</div>
              <p className="text-xs text-gray-600">{metrics.orActive}/{metrics.orTotal} active</p>
              <Progress value={metrics.orUtilization} className="mt-2 h-2" />
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Shield className="h-4 w-4 mr-2 text-red-600" />
                ICU Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{metrics.icuOccupied}/{metrics.icuTotal}</div>
              <p className="text-xs text-gray-600">{metrics.icuTotal - metrics.icuOccupied} bed available</p>
              <Progress value={(metrics.icuOccupied / metrics.icuTotal) * 100} className="mt-2 h-2" />
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Alerts & Critical Info */}
          <div className="lg:col-span-1 space-y-4">
            {/* Critical Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <AlertTriangle className="h-5 w-5 mr-2 text-red-600" />
                  Critical Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 max-h-96 overflow-y-auto">
                {alerts.map((alert) => (
                  <Alert key={alert.id} className={`border-l-4 ${getAlertColor(alert.type)}`}>
                    <AlertTitle className="text-sm font-medium">{alert.title}</AlertTitle>
                    <AlertDescription className="text-xs">
                      {alert.description}
                      {alert.action && (
                        <div className="mt-2">
                          <Button size="sm" variant="outline" className="text-xs">
                            {alert.action}
                          </Button>
                        </div>
                      )}
                      <div className="text-xs text-gray-500 mt-1">{alert.time}</div>
                    </AlertDescription>
                  </Alert>
                ))}
              </CardContent>
            </Card>

            {/* Staff Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Users className="h-5 w-5 mr-2 text-blue-600" />
                  Staff Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Nursing Staff</span>
                    <span className="text-sm text-gray-600">{metrics.nursingStaffOnDuty} on duty</span>
                  </div>
                  <Progress value={(metrics.nursingStaffOnDuty / 100) * 100} className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Doctors</span>
                    <span className="text-sm text-gray-600">{metrics.doctorsOnDuty} on duty</span>
                  </div>
                  <Progress value={(metrics.doctorsOnDuty / 50) * 100} className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Fatigue Index</span>
                    <span className="text-sm text-gray-600">{metrics.staffFatigueIndex}/10</span>
                  </div>
                  <Progress value={(metrics.staffFatigueIndex / 10) * 100} className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Avg Workload</span>
                    <span className="text-sm text-gray-600">{metrics.averageWorkload} patients/nurse</span>
                  </div>
                  <Progress value={(metrics.averageWorkload / 3) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Center & Right Column - Main Dashboard */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="patients">Patients</TabsTrigger>
                <TabsTrigger value="predictive">Predictive</TabsTrigger>
                <TabsTrigger value="system">System</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-4">
                {/* Hospital Map */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <MapPin className="h-5 w-5 mr-2 text-green-600" />
                      Hospital Bed Management Map
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
                        <div className="text-xs font-medium text-red-800 mb-2">ICU</div>
                        <div className="text-lg font-bold text-red-900">{metrics.icuOccupied}/{metrics.icuTotal}</div>
                        <div className="text-xs text-red-600">Full</div>
                      </div>
                      <div className="text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                        <div className="text-xs font-medium text-yellow-800 mb-2">Ward-A</div>
                        <div className="text-lg font-bold text-yellow-900">14/18</div>
                        <div className="text-xs text-yellow-600">Available</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                        <div className="text-xs font-medium text-green-800 mb-2">Ward-B</div>
                        <div className="text-lg font-bold text-green-900">19/20</div>
                        <div className="text-xs text-green-600">Available</div>
                      </div>
                      <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="text-xs font-medium text-blue-800 mb-2">OR Suite</div>
                        <div className="text-lg font-bold text-blue-900">{metrics.orActive}/{metrics.orTotal}</div>
                        <div className="text-xs text-blue-600">{metrics.orUtilization}% Util</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Predictive Forecasts */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <TrendingUp className="h-5 w-5 mr-2 text-purple-600" />
                      Predictive Forecasts (Next 24 Hours)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium text-sm mb-3">Admission Forecast</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">ED</span>
                            <span className="text-sm font-medium">42 (↑ 18%)</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Ward</span>
                            <span className="text-sm font-medium">28 (↓ 8%)</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">ICU</span>
                            <span className="text-sm font-medium">5 (+2)</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-sm mb-3">Recommended Actions</h4>
                        <div className="space-y-2">
                          <div className="flex items-center text-sm">
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                            Call 12 extra ED nurses
                          </div>
                          <div className="flex items-center text-sm">
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                            Prepare isolation rooms
                          </div>
                          <div className="flex items-center text-sm">
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                            Alert pharmacy for antivirals
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="patients" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Heart className="h-5 w-5 mr-2 text-red-600" />
                      Real-Time Patient Monitoring
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {patients.map((patient) => (
                        <div key={patient.id} className="border rounded-lg p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h4 className="font-medium">{patient.name}</h4>
                              <p className="text-sm text-gray-600">
                                {patient.age} years • {patient.ward} • {patient.bedNumber}
                              </p>
                            </div>
                            <div className="flex space-x-2">
                              <Badge className={getConditionColor(patient.condition)}>
                                {patient.condition}
                              </Badge>
                              <Badge variant="outline" className={getAlertLevelColor(patient.alertLevel)}>
                                {patient.alertLevel} alert
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-4 gap-4 text-sm">
                            <div className="flex items-center">
                              <Heart className="h-4 w-4 mr-1 text-red-500" />
                              <span>{patient.vitals.heartRate} bpm</span>
                            </div>
                            <div className="flex items-center">
                              <Activity className="h-4 w-4 mr-1 text-blue-500" />
                              <span>{patient.vitals.spo2}%</span>
                            </div>
                            <div className="flex items-center">
                              <Zap className="h-4 w-4 mr-1 text-green-500" />
                              <span>{patient.vitals.bloodPressure}</span>
                            </div>
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-1 text-orange-500" />
                              <span>{patient.vitals.temperature}°C</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="predictive" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Cpu className="h-5 w-5 mr-2 text-blue-600" />
                      AI Predictive Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-medium mb-3">Patient Flow Predictions</h4>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="text-center p-4 bg-blue-50 rounded-lg">
                            <div className="text-2xl font-bold text-blue-900">89%</div>
                            <div className="text-sm text-blue-700">12hr Accuracy</div>
                          </div>
                          <div className="text-center p-4 bg-green-50 rounded-lg">
                            <div className="text-2xl font-bold text-green-900">86%</div>
                            <div className="text-sm text-green-700">24hr Accuracy</div>
                          </div>
                          <div className="text-center p-4 bg-purple-50 rounded-lg">
                            <div className="text-2xl font-bold text-purple-900">78%</div>
                            <div className="text-sm text-purple-700">48hr Accuracy</div>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-3">Risk Predictions</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                            <span className="text-sm font-medium">ICU Transfer Risk</span>
                            <span className="text-sm font-bold text-red-600">3 patients (High)</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                            <span className="text-sm font-medium">Readmission Risk</span>
                            <span className="text-sm font-bold text-yellow-600">8 patients (Medium)</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                            <span className="text-sm font-medium">Discharge Ready</span>
                            <span className="text-sm font-bold text-green-600">12 patients (High)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="system" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Database className="h-5 w-5 mr-2 text-green-600" />
                      System Performance & Architecture
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium mb-3">Edge Computing Status</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Patient-Proximate Edge</span>
                            <Badge className="bg-green-100 text-green-800">Active</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Ward-Level Edge</span>
                            <Badge className="bg-green-100 text-green-800">Active</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Hospital-Level Edge</span>
                            <Badge className="bg-green-100 text-green-800">Active</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-3">Network Performance</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">5G Latency</span>
                            <span className="text-sm font-medium">2ms</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Data Throughput</span>
                            <span className="text-sm font-medium">18.5 Gbps</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Network Reliability</span>
                            <span className="text-sm font-medium">99.999%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <h4 className="font-medium mb-3">AI Model Performance</h4>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-lg font-bold">94.3%</div>
                          <div className="text-xs text-gray-600">ICU Risk Accuracy</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-lg font-bold">98.3%</div>
                          <div className="text-xs text-gray-600">ECG Analysis</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-lg font-bold">92.1%</div>
                          <div className="text-xs text-gray-600">Discharge Prediction</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Navigation Footer */}
        <div className="mt-6 flex justify-center space-x-4">
          <Button
            variant="outline"
            onClick={() => setActiveModule('patients')}
            className="flex items-center space-x-2"
          >
            <Monitor className="h-4 w-4" />
            <span>Patient Monitoring</span>
          </Button>
          <Button
            variant="outline"
            onClick={() => setActiveModule('beds')}
            className="flex items-center space-x-2"
          >
            <BedDouble className="h-4 w-4" />
            <span>Bed Management</span>
          </Button>
        </div>
      </div>
    )
  }

  return renderActiveModule()
}