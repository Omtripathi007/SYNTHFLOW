import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  try {
    // Simulate real-time hospital metrics
    const metrics = {
      edQueue: Math.floor(Math.random() * 20) + 20,
      edWaitTime: Math.floor(Math.random() * 30) + 20,
      bedOccupancy: Number((Math.random() * 20 + 75).toFixed(1)),
      totalBeds: 500,
      availableBeds: Math.floor(Math.random() * 15) + 5,
      orUtilization: Math.floor(Math.random() * 20) + 65,
      orActive: Math.floor(Math.random() * 8) + 15,
      orTotal: 25,
      icuOccupied: Math.floor(Math.random() * 5) + 12,
      icuTotal: 15,
      staffFatigueIndex: Number((Math.random() * 3 + 7).toFixed(1)),
      nursingStaffOnDuty: Math.floor(Math.random() * 20) + 75,
      doctorsOnDuty: Math.floor(Math.random() * 10) + 35,
      averageWorkload: Number((Math.random() * 1 + 2).toFixed(1)),
      timestamp: new Date().toISOString()
    }

    return NextResponse.json(metrics)
  } catch (error) {
    console.error('Error fetching hospital metrics:', error)
    return NextResponse.json(
      { error: 'Failed to fetch hospital metrics' },
      { status: 500 }
    )
  }
}