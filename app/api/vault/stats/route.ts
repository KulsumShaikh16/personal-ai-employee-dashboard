import { getVaultStats, getRecentActivity } from '@/lib/vault-data';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const stats = getVaultStats();
    const recentActivity = getRecentActivity(10);

    return NextResponse.json({
      stats: {
        watchersActive: 2,
        watchersTotal: 2,
        pendingActions: stats.pendingActions,
        pendingApprovals: stats.pendingApprovals,
        recentActivity: stats.recentActivity,
        completedTasks: stats.completedTasks,
        activePlans: stats.activePlans,
      },
      recentActivity,
    });
  } catch (error) {
    console.error('Error fetching vault data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch vault data' },
      { status: 500 }
    );
  }
}
