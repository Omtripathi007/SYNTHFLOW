'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { 
  BedDouble, 
  Users, 
  MapPin, 
  AlertTriangle,
  TrendingUp,
  Clock,
  Shield,
  Zap,
  Activity,
  Filter,
  Search,
  RefreshCw,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react'

interface Bed {
  id: string
  number: string
  ward: string
  type: 'ICU' | 'General' | 'Private' | 'Emergency'
  status: 'occupied' | 'available' | 'maintenance' | 'reserved'
  patient?: {
    name: string
    age: number
    condition: 'stable' | 'critical' | 'moderate'
    admissionDate: string
    expectedDischarge?: string
  }
  equipment: string[]
  isolation: boolean
  lastCleaned?: string
  priority: 'high' | 'medium' | 'low'
}

interface Ward {
  name: string
  totalBeds: number
  occupiedBeds: number
  availableBeds: number
  maintenanceBeds: number
  reservedBeds: number
  occupancyRate: number
  type: string
}

export default function BedManagementSystem() {
  const [beds, setBeds] = useState<Bed[]>([
    {
      id: 'B001',
      number: 'ICU-001',
      ward: 'ICU',
      type: 'ICU',
      status: 'occupied',
      patient: {
        name: 'Mr. Sharma',
        age: 68,
        condition: 'critical',
        admissionDate: '2025-11-25',
        expectedDischarge: '2025-12-02'
      },
      equipment: ['Ventilator', 'Cardiac Monitor', 'Infusion Pump'],
      isolation: true,
      lastCleaned: '2025-11-25',
      priority: 'high'
    },
    {
      id: 'B002',
      number: 'ICU-002',
      ward: 'ICU',
      type: 'ICU',
      status: 'occupied',
      patient: {
        name: 'Mrs. Verma',
        age: 45,
        condition: 'critical',
        admissionDate: '2025-11-28'
      },
      equipment: ['Ventilator', 'Cardiac Monitor', 'Dialysis Machine'],
      isolation: false,
      lastCleaned: '2025-11-28',
      priority: 'high'
    },
    {
      id: 'B003',
      number: 'ICU-003',
      ward: 'ICU',
      type: 'ICU',
      status: 'available',
      equipment: ['Ventilator', 'Cardiac Monitor'],
      isolation: false,
      lastCleaned: '2025-11-30',
      priority: 'high'
    },
    {
      id: 'B004',
      number: 'A-101',
      ward: 'Ward-A',
      type: 'General',
      status: 'occupied',
      patient: {
        name: 'Mr. Patel',
        age: 72,
        condition: 'moderate',
        admissionDate: '2025-11-29',
        expectedDischarge: '2025-12-03'
      },
      equipment: ['Bed Monitor', 'Oxygen Supply'],
      isolation: false,
      lastCleaned: '2025-11-29',
      priority: 'medium'
    },
    {
      id: 'B005',
      number: 'A-102',
      ward: 'Ward-A',
      type: 'General',
      status: 'available',
      equipment: ['Bed Monitor'],
      isolation: false,
      lastCleaned: '2025-11-30',
      priority: 'medium'
    },
    {
      id: 'B006',
      number: 'A-103',
      ward: 'Ward-A',
      type: 'General',
      status: 'maintenance',
      equipment: ['Bed Monitor'],
      isolation: false,
      lastCleaned: '2025-11-28',
      priority: 'low'
    },
    {
      id: 'B007',
      number: 'B-201',
      ward: 'Ward-B',
      type: 'Private',
      status: 'reserved',
      equipment: ['Bed Monitor', 'TV', 'Refrigerator'],
      isolation: false,
      lastCleaned: '2025-11-30',
      priority: 'medium'
    },
    {
      id: 'B008',
      number: 'B-202',
      ward: 'Ward-B',
      type: 'Private',
      status: 'occupied',
      patient: {
        name: 'Ms. Gupta',
        age: 34,
        condition: 'stable',
        admissionDate: '2025-11-30',
        expectedDischarge: '2025-12-02'
      },
      equipment: ['Bed Monitor', 'TV'],
      isolation: false,
      lastCleaned: '2025-11-30',
      priority: 'medium'
    }
  ])

  const [wards] = useState<Ward[]>([
    {
      name: 'ICU',
      totalBeds: 15,
      occupiedBeds: 14,
      availableBeds: 1,
      maintenanceBeds: 0,
      reservedBeds: 0,
      occupancyRate: 93.3,
      type: 'Critical Care'
    },
    {
      name: 'Ward-A',
      totalBeds: 50,
      occupiedBeds: 42,
      availableBeds: 6,
      maintenanceBeds: 2,
      reservedBeds: 0,
      occupancyRate: 84.0,
      type: 'General Ward'
    },
    {
      name: 'Ward-B',
      totalBeds: 40,
      occupiedBeds: 35,
      availableBeds: 3,
      maintenanceBeds: 1,
      reservedBeds: 1,
      occupancyRate: 87.5,
      type: 'Private Ward'
    },
    {
      name: 'Emergency',
      totalBeds: 20,
      occupiedBeds: 18,
      availableBeds: 2,
      maintenanceBeds: 0,
      reservedBeds: 0,
      occupancyRate: 90.0,
      type: 'Emergency Ward'
    }
  ])

  const [selectedWard, setSelectedWard] = useState<string>('all')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date())
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'occupied': return 'bg-red-100 text-red-800 border-red-200'
      case 'available': return 'bg-green-100 text-green-800 border-green-200'
      case 'maintenance': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'reserved': return 'bg-blue-100 text-blue-800 border-blue-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'occupied': return <Users className="h-4 w-4 text-red-500" />
      case 'available': return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'maintenance': return <AlertCircle className="h-4 w-4 text-yellow-500" />
      case 'reserved': return <Clock className="h-4 w-4 text-blue-500" />
      default: return <XCircle className="h-4 w-4 text-gray-500" />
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

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  const filteredBeds = beds.filter(bed => {
    const matchesWard = selectedWard === 'all' || bed.ward === selectedWard
    const matchesStatus = selectedStatus === 'all' || bed.status === selectedStatus
    const matchesSearch = searchTerm === '' || 
      bed.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bed.patient?.name.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesWard && matchesStatus && matchesSearch
  })

  const totalBeds = beds.length
  const occupiedBeds = beds.filter(b => b.status === 'occupied').length
  const availableBeds = beds.filter(b => b.status === 'available').length
  const overallOccupancy = totalBeds > 0 ? (occupiedBeds / totalBeds) * 100 : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg">
              <BedDouble className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Bed Management System</h1>
              <p className="text-sm text-gray-600">Real-time bed allocation & predictive management</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <span className="text-sm text-gray-500">
              Last updated: {lastUpdate.toLocaleTimeString()}
            </span>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
              <BedDouble className="h-4 w-4 mr-2 text-blue-600" />
              Total Beds
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{totalBeds}</div>
            <p className="text-xs text-gray-600">Across all wards</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
              <Users className="h-4 w-4 mr-2 text-red-600" />
              Occupied
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-900">{occupiedBeds}</div>
            <p className="text-xs text-gray-600">{overallOccupancy.toFixed(1)}% occupancy</p>
            <Progress value={overallOccupancy} className="mt-2 h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
              <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
              Available
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{availableBeds}</div>
            <p className="text-xs text-gray-600">Ready for allocation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
              <AlertTriangle className="h-4 w-4 mr-2 text-yellow-600" />
              Critical Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-900">3</div>
            <p className="text-xs text-gray-600">Require immediate action</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ward Overview */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-purple-600" />
                Ward Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {wards.map((ward) => (
                <div key={ward.name} className="border rounded-lg p-3">
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <h4 className="font-medium">{ward.name}</h4>
                      <p className="text-xs text-gray-600">{ward.type}</p>
                    </div>
                    <Badge className={ward.occupancyRate > 90 ? 'bg-red-100 text-red-800' : ward.occupancyRate > 80 ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}>
                      {ward.occupancyRate.toFixed(1)}%
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                    <div className="flex justify-between">
                      <span>Occupied:</span>
                      <span className="font-medium">{ward.occupiedBeds}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Available:</span>
                      <span className="font-medium text-green-600">{ward.availableBeds}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Maintenance:</span>
                      <span className="font-medium text-yellow-600">{ward.maintenanceBeds}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Reserved:</span>
                      <span className="font-medium text-blue-600">{ward.reservedBeds}</span>
                    </div>
                  </div>
                  
                  <Progress value={ward.occupancyRate} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Recommendations */}
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="h-5 w-5 mr-2 text-blue-600" />
                AI Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Alert className="border-red-200 bg-red-50">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <AlertTitle className="text-red-800 text-sm">ICU Capacity Critical</AlertTitle>
                <AlertDescription className="text-red-700 text-xs">
                  Only 1 bed available. Consider transferring stable patients to general wards.
                </AlertDescription>
              </Alert>
              
              <div className="space-y-2">
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1"></div>
                  <div>
                    <p className="text-sm font-medium">Optimize Ward-A</p>
                    <p className="text-xs text-gray-600">2 beds can be freed by tomorrow morning</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-1"></div>
                  <div>
                    <p className="text-sm font-medium">Preventive Maintenance</p>
                    <p className="text-xs text-gray-600">Schedule bed A-103 repair during low occupancy</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bed Details */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center">
                  <BedDouble className="h-5 w-5 mr-2 text-green-600" />
                  Bed Details
                </CardTitle>
                
                <div className="flex space-x-2">
                  <select
                    value={selectedWard}
                    onChange={(e) => setSelectedWard(e.target.value)}
                    className="px-3 py-1 border rounded text-sm"
                  >
                    <option value="all">All Wards</option>
                    {wards.map(ward => (
                      <option key={ward.name} value={ward.name}>{ward.name}</option>
                    ))}
                  </select>
                  
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="px-3 py-1 border rounded text-sm"
                  >
                    <option value="all">All Status</option>
                    <option value="occupied">Occupied</option>
                    <option value="available">Available</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="reserved">Reserved</option>
                  </select>
                  
                  <div className="relative">
                    <Search className="h-4 w-4 absolute left-2 top-2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8 pr-3 py-1 border rounded text-sm"
                    />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {filteredBeds.map((bed) => (
                  <div key={bed.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center space-x-3">
                        {getStatusIcon(bed.status)}
                        <div>
                          <h4 className="font-medium">{bed.number}</h4>
                          <p className="text-sm text-gray-600">{bed.ward} • {bed.type}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${getPriorityColor(bed.priority)}`}></div>
                        <Badge className={getStatusColor(bed.status)} variant="outline">
                          {bed.status}
                        </Badge>
                      </div>
                    </div>
                    
                    {bed.patient && (
                      <div className="bg-gray-50 rounded p-3 mb-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium text-sm">{bed.patient.name}</p>
                            <p className="text-xs text-gray-600">
                              {bed.patient.age} years • Admitted {bed.patient.admissionDate}
                            </p>
                            {bed.patient.expectedDischarge && (
                              <p className="text-xs text-gray-600">
                                Expected discharge: {bed.patient.expectedDischarge}
                              </p>
                            )}
                          </div>
                          <Badge className={getConditionColor(bed.patient.condition)} variant="outline">
                            {bed.patient.condition}
                          </Badge>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Shield className="h-3 w-3 text-gray-400" />
                          <span>{bed.equipment.length} equipment</span>
                        </div>
                        {bed.isolation && (
                          <div className="flex items-center space-x-1">
                            <AlertTriangle className="h-3 w-3 text-yellow-500" />
                            <span>Isolation</span>
                          </div>
                        )}
                        {bed.lastCleaned && (
                          <div className="flex items-center space-x-1">
                            <Zap className="h-3 w-3 text-blue-500" />
                            <span>Cleaned {bed.lastCleaned}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex space-x-1">
                        {bed.status === 'available' && (
                          <Button size="sm" variant="outline">Allocate</Button>
                        )}
                        <Button size="sm" variant="ghost">Details</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}