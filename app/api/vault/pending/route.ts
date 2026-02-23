import { getFilesFromFolder } from '@/lib/vault-data';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const needsAction = getFilesFromFolder('Needs_Action');
    const pendingApproval = getFilesFromFolder('Pending_Approval');

    return NextResponse.json({
      needsAction,
      pendingApproval,
    });
  } catch (error) {
    console.error('Error fetching pending items:', error);
    return NextResponse.json(
      { error: 'Failed to fetch pending items' },
      { status: 500 }
    );
  }
}
