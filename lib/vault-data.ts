import fs from 'fs';
import path from 'path';

const VAULT_PATH = path.join(process.cwd(), '..', '..', '..');

export interface VaultStats {
  pendingActions: number;
  pendingApprovals: number;
  completedTasks: number;
  activePlans: number;
  recentActivity: number;
}

export interface VaultFile {
  id: string;
  title: string;
  type: string;
  status: string;
  date: string;
  preview?: string;
  content?: string;
}

export function getVaultStats(): VaultStats {
  try {
    const needsActionPath = path.join(VAULT_PATH, 'Needs_Action');
    const pendingApprovalPath = path.join(VAULT_PATH, 'Pending_Approval');
    const donePath = path.join(VAULT_PATH, 'Done');
    const plansPath = path.join(VAULT_PATH, 'Plans');

    const pendingActions = fs.existsSync(needsActionPath)
      ? fs.readdirSync(needsActionPath).filter(f => f.endsWith('.md')).length
      : 0;

    const pendingApprovals = fs.existsSync(pendingApprovalPath)
      ? fs.readdirSync(pendingApprovalPath).filter(f => f.endsWith('.md')).length
      : 0;

    const completedTasks = fs.existsSync(donePath)
      ? fs.readdirSync(donePath).filter(f => f.endsWith('.md')).length
      : 0;

    const activePlans = fs.existsSync(plansPath)
      ? fs.readdirSync(plansPath).filter(f => f.endsWith('.md')).length
      : 0;

    return {
      pendingActions,
      pendingApprovals,
      completedTasks,
      activePlans,
      recentActivity: pendingActions + pendingApprovals + completedTasks,
    };
  } catch (error) {
    console.error('Error reading vault stats:', error);
    return {
      pendingActions: 0,
      pendingApprovals: 0,
      completedTasks: 0,
      activePlans: 0,
      recentActivity: 0,
    };
  }
}

export function getFilesFromFolder(folderName: string, limit?: number): VaultFile[] {
  try {
    const folderPath = path.join(VAULT_PATH, folderName);

    if (!fs.existsSync(folderPath)) {
      return [];
    }

    const files = fs.readdirSync(folderPath)
      .filter(f => f.endsWith('.md'))
      .map(filename => {
        const filePath = path.join(folderPath, filename);
        const stats = fs.statSync(filePath);
        const content = fs.readFileSync(filePath, 'utf-8');

        // Extract first line as preview
        const lines = content.split('\n').filter(l => l.trim());
        const preview = lines.find(l => !l.startsWith('#') && !l.startsWith('---')) || '';

        return {
          id: filename.replace('.md', ''),
          title: filename.replace('.md', '').replace(/_/g, ' '),
          type: filename.startsWith('EMAIL') ? 'email' : filename.startsWith('WHATSAPP') ? 'whatsapp' : 'other',
          status: folderName.toLowerCase().replace('_', ' '),
          date: stats.mtime.toISOString().split('T')[0],
          preview: preview.substring(0, 100),
          content,
        };
      })
      .sort((a, b) => b.date.localeCompare(a.date));

    return limit ? files.slice(0, limit) : files;
  } catch (error) {
    console.error(`Error reading ${folderName}:`, error);
    return [];
  }
}

export function getRecentActivity(limit: number = 10): Array<{
  type: string;
  message: string;
  time: string;
  status: string;
}> {
  try {
    const allFiles: Array<{ file: VaultFile; folder: string }> = [];

    ['Done', 'Needs_Action', 'Pending_Approval'].forEach(folder => {
      const files = getFilesFromFolder(folder, 20);
      files.forEach(file => allFiles.push({ file, folder }));
    });

    allFiles.sort((a, b) => b.file.date.localeCompare(a.file.date));

    return allFiles.slice(0, limit).map(({ file, folder }) => ({
      type: file.type,
      message: file.title,
      time: getRelativeTime(file.date),
      status: folder === 'Done' ? 'completed' : folder === 'Pending_Approval' ? 'pending' : 'action',
    }));
  } catch (error) {
    console.error('Error getting recent activity:', error);
    return [];
  }
}

function getRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) return `${diffMins} min ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  return date.toLocaleDateString();
}
