import { logger, schedules } from '@trigger.dev/sdk';
import { getSupabase } from '../app/api/lib/supabase';

// Free-tier Supabase pauses after 7 idle days; a real query daily keeps it awake.
export const supabaseKeepAlive = schedules.task({
  id: 'supabase-keep-alive',
  cron: '0 0 * * *', // daily 00:00 UTC
  run: async () => {
    const { error } = await getSupabase().from('site_content').select('id').limit(1);
    // Throw so Trigger.dev retries and flags the run.
    if (error) throw new Error(`Supabase ping failed: ${error.message}`);
    logger.log('Supabase ping ok');
  },
});
