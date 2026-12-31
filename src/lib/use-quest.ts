import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { snapshotSchema, type Session } from './quest';

export function useQuest(session: Session | null) {
  const client = useQueryClient();
  const [offset, setOffset] = useState(0);
  const [connected, setConnected] = useState(false);
  const query = useQuery({
    queryKey: ['quest', session?.room_id, session?.token],
    enabled: !!session,
    queryFn: async () => {
      if (!session) throw new Error('Join a room first.');
      const start = Date.now();
      const { data, error } = await supabase.rpc('quest_snapshot', { p_room_id: session.room_id, p_token: session.token });
      if (error) throw new Error(error.message);
      const snapshot = snapshotSchema.parse(data);
      setOffset(Date.parse(snapshot.server_now) - (start + Date.now()) / 2);
      return snapshot;
    },
    refetchInterval: 15000,
    refetchOnWindowFocus: true,
    retry: 1,
  });
  useEffect(() => {
    if (!session) return;
    let pending: ReturnType<typeof setTimeout> | undefined;
    const refresh = () => { clearTimeout(pending); pending = setTimeout(() => { void client.invalidateQueries({ queryKey: ['quest', session.room_id, session.token] }); },150); };
    const channel = supabase.channel(`quest-${session.room_id}-${crypto.randomUUID()}`)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'quest_rooms', filter: `id=eq.${session.room_id}` }, refresh)
      .subscribe(status => { setConnected(status === 'SUBSCRIBED'); if (status === 'SUBSCRIBED') refresh(); });
    return () => { clearTimeout(pending); void supabase.removeChannel(channel); };
  }, [session, client]);
  return { ...query, offset, connected };
}
