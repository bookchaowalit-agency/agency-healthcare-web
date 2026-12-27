import { startReporting } from '@/lib/sentry-late';

startReporting(process.env.NEXT_PUBLIC_SENTRY_DSN);
