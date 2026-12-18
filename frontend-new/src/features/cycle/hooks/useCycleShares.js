import { useCallback, useEffect, useState } from 'react';
import { supabase, mapCycleShareRow } from '../../../supabaseClient';

/**
 * Cycle sharing: a user can invite any other Emote account (by email,
 * regardless of that account's own profile) to view their cycle read-only.
 * The invite sits as 'pending' until the recipient accepts it — nothing is
 * visible to them before that (see the widened SELECT policies in
 * 20261117000001_cycle_shares_table.sql; insert/update/delete on the
 * actual cycle tables stay owner-only no matter what, enforced by Postgres
 * itself, not just by hiding buttons in the UI).
 *
 * `sharesIOwn` — people the current user has invited (pending or accepted).
 * `sharesWithMe` — invites addressed to the current user (pending, need a
 * response) or already accepted (available to switch into read-only).
 */
export function useCycleShares(user) {
  const [shares, setShares] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadShares = useCallback(async () => {
    if (!supabase || !user?.id) {
      setShares([]);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    const { data, error: rpcError } = await supabase.rpc('list_my_cycle_shares');
    if (rpcError) {
      setError(rpcError.message || 'Could not load cycle shares.');
    } else {
      setError('');
      setShares((data || []).map(mapCycleShareRow));
    }
    setIsLoading(false);
  }, [user?.id]);

  useEffect(() => {
    loadShares();
  }, [loadShares]);

  const shareWith = useCallback(
    async (email) => {
      if (!supabase || !user?.id) return { error: 'offline' };
      const trimmed = (email || '').trim();
      if (!trimmed) return { error: 'Enter an email address.' };

      const { data: foundId, error: lookupError } = await supabase.rpc('find_user_id_by_email', { lookup_email: trimmed });
      if (lookupError) return { error: lookupError.message };
      if (!foundId) return { error: "No Emote account found with that email." };
      if (foundId === user.id) return { error: "You can't share your cycle with yourself." };

      const { error: insertError } = await supabase
        .from('cycle_shares')
        .insert({ owner_id: user.id, shared_with_id: foundId, status: 'pending' });
      if (insertError) {
        if (insertError.code === '23505') return { error: "You've already shared your cycle with this person." };
        return { error: insertError.message };
      }
      await loadShares();
      return { error: null };
    },
    [user?.id, loadShares],
  );

  const acceptShare = useCallback(
    async (shareId) => {
      if (!supabase) return { error: 'offline' };
      const { error: updateError } = await supabase
        .from('cycle_shares')
        .update({ status: 'accepted', responded_at: new Date().toISOString() })
        .eq('id', shareId);
      if (updateError) return { error: updateError.message };
      await loadShares();
      return { error: null };
    },
    [loadShares],
  );

  /** Decline a pending invite, revoke one you sent, or leave one you accepted — all the same "end this relationship" action, available to either side. */
  const removeShare = useCallback(
    async (shareId) => {
      if (!supabase) return { error: 'offline' };
      const { error: deleteError } = await supabase.from('cycle_shares').delete().eq('id', shareId);
      if (deleteError) return { error: deleteError.message };
      await loadShares();
      return { error: null };
    },
    [loadShares],
  );

  const sharesIOwn = shares.filter((s) => s.role === 'owner');
  const sharesWithMe = shares.filter((s) => s.role === 'recipient');
  const pendingInvitesForMe = sharesWithMe.filter((s) => s.status === 'pending');
  const acceptedSharesWithMe = sharesWithMe.filter((s) => s.status === 'accepted');

  return {
    isLoading,
    error,
    shares,
    sharesIOwn,
    sharesWithMe,
    pendingInvitesForMe,
    acceptedSharesWithMe,
    shareWith,
    acceptShare,
    removeShare,
    refresh: loadShares,
  };
}
