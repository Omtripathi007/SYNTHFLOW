import { NextRequest, NextResponse } from 'next/server'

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

export async function GET() {
  try {
    // Simulate real-time patient data
    const patients: Patient[] = [
      {
        id: 'P001',
        name: 'Mr. Sharma',
        age: 68,
        ward: 'ICU',
        bedNumber: 'ICU-Bed-14',
        condition: 'critical',
        vitals: {
          heartRate: Math.floor(Math.random() * 20) + 70,
          spo2: Math.floor(Math.random() * 5) + 95,
          bloodPressure: `${Math.floor(Math.random() * 20) + 120}/${Math.floor(Math.random() * 15) + 75}`,
          temperature: Number((Math.random() * 2 + 36.5).toFixed(1))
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
          heartRate: Math.floor(Math.random() * 15) + 65,
          spo2: Math.floor(Math.random() * 3) + 97,
          bloodPressure: `${Math.floor(Math.random() * 15) + 110}/${Math.floor(Math.random() * 10) + 70}`,
          temperature: Number((Math.random() * 1 + 36.0).toFixed(1))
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
          heartRate: Math.floor(Math.random() * 25) + 80,
          spo2: Math.floor(Math.random() * 10) + 85,
          bloodPressure: `${Math.floor(Math.random() * 25) + 130}/${Math.floor(Math.random() * 20) + 85}`,
          temperature: Number((Math.random() * 2 + 37.0).toFixed(1))
        },
        alertLevel: Math.random() > 0.5 ? 'high' : 'medium'
      },
      {
        id: 'P004',
        name: 'Ms. Gupta',
        age: 34,
        ward: 'Ward-B',
        bedNumber: 'B-112',
        condition: 'moderate',
        vitals: {
          heartRate: Math.floor(Math.random() * 20) + 75,
          spo2: Math.floor(Math.random() * 4) + 96,
          bloodPressure: `${Math.floor(Math.random() * 18) + 115}/${Math.floor(Math.random() * 12) + 72}`,
          temperature: Number((Math.random() * 1.5 + 36.8).toFixed(1))
        },
        alertLevel: 'low'
      },
      {
        id: 'P005',
        name: 'Dr. Kumar',
        age: 58,
        ward: 'ICU',
        bedNumber: 'ICU-Bed-03',
        condition: 'critical',
        vitals: {
          heartRate: Math.floor(Math.random() * 30) + 85,
          spo2: Math.floor(Math.random() * 8) + 88,
          bloodPressure: `${Math.floor(Math.random() * 30) + 140}/${Math.floor(Math.random() * 25) + 90}`,
          temperature: Number((Math.random() * 2.5 + 37.5).toFixed(1))
        },
        alertLevel: Math.random() > 0.3 ? 'high' : 'medium'
      }
    ]

    return NextResponse.json(patients)
  } catch (error) {
    console.error('Error fetching patient data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch patient data' },
      { status: 500 }
    )
  }
}