import { NextRequest, NextResponse } from 'next/server'

interface Alert {
  id: string
  type: 'critical' | 'warning' | 'info'
  title: string
  description: string
  time: string
  action?: string
}

export async function GET() {
  try {
    // Simulate real-time alerts
    const alerts: Alert[] = [
      {
        id: '1',
        type: 'critical',
        title: 'ICU Bed Crisis',
        description: 'Predicted 3 new ICU admissions in next 2 hours based on ED triage data',
        time: '2 min ago',
        action: 'Activate surge protocols'
      },
      {
        id: '2',
        type: 'warning',
        title: 'OR #5 Running Behind Schedule',
        description: '45 minutes delay due to anesthesia complication during cardiac procedure',
        time: '5 min ago',
        action: 'Reschedule subsequent surgeries'
      },
      {
        id: '3',
        type: 'warning',
        title: 'Drug Shortage Alert',
        description: 'Remdesivir stock below 3 days supply. Auto-purchase order submitted to Apollo Pharma.',
        time: '12 min ago',
        action: 'Contact alternative suppliers'
      },
      {
        id: '4',
        type: 'info',
        title: 'Staff Fatigue Warning',
        description: '3 nurses approaching 10-hour shift limit. Recommend rotation.',
        time: '18 min ago',
        action: 'Schedule shift change'
      },
      {
        id: '5',
        type: 'critical',
        title: 'Patient Deterioration Alert',
        description: 'Patient Mr. Patel (ICU-Bed-08) showing early signs of sepsis - elevated lactate, fever',
        time: '1 min ago',
        action: 'Immediate physician review required'
      }
    ]

    return NextResponse.json(alerts)
  } catch (error) {
    console.error('Error fetching alerts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch alerts' },
      { status: 500 }
    )
  }
}