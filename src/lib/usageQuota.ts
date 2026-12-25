import {
  DAILY_EXPORT_LIMIT,
  DAILY_VIEW_LIMIT,
  type UsageQuota,
} from '../types';
import { isSupabaseConfigured, supabase } from './supabase';

function todayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function quotaStorageKey(userId: string): string {
  return `sifupaper_usage_${userId}_${todayKey()}`;
}

export function getUsageQuota(userId: string): UsageQuota {
  const date = todayKey();
  try {
    const raw = localStorage.getItem(quotaStorageKey(userId));
    if (raw) {
      const parsed = JSON.parse(raw) as UsageQuota;
      if (parsed.date === date) return parsed;
    }
  } catch {
    // Ignore storage read errors
  }
  return { date, views: 0, exports: 0, viewedIds: [] };
}

function saveUsageQuota(userId: string, quota: UsageQuota): void {
  try {
    localStorage.setItem(quotaStorageKey(userId), JSON.stringify(quota));
  } catch {
    // Ignore storage write errors
  }
}

export function recordQuestionViews(
  userId: string,
  questionIds: string[]
): { quota: UsageQuota; allowed: boolean } {
  const quota = getUsageQuota(userId);
  const existing = new Set(quota.viewedIds);
  const newlyViewed = questionIds.filter((id) => !existing.has(id));

  if (newlyViewed.length === 0) {
    return { quota, allowed: quota.views <= DAILY_VIEW_LIMIT };
  }

  const remaining = Math.max(0, DAILY_VIEW_LIMIT - quota.views);
  if (remaining === 0) {
    return { quota, allowed: false };
  }

  const toCount = newlyViewed.slice(0, remaining);
  const updated: UsageQuota = {
    ...quota,
    views: quota.views + toCount.length,
    viewedIds: [...quota.viewedIds, ...toCount],
  };
  saveUsageQuota(userId, updated);
  return { quota: updated, allowed: true };
}

export async function consumeWorksheetExport(
  userId: string
): Promise<{ quota: UsageQuota; allowed: boolean }> {
  const quota = getUsageQuota(userId);
  if (quota.exports >= DAILY_EXPORT_LIMIT) {
    return { quota, allowed: false };
  }

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.rpc('increment_usage', {
        p_type: 'export',
      });
      if (!error && data && data.allowed === false) {
        return {
          quota: { ...quota, exports: DAILY_EXPORT_LIMIT },
          allowed: false,
        };
      }
    } catch {
      // Fall back to local quota enforcement
    }
  }

  const updated: UsageQuota = {
    ...quota,
    exports: quota.exports + 1,
  };
  saveUsageQuota(userId, updated);
  return { quota: updated, allowed: true };
}
