/**
 * Uptime monitoring endpoint to prevent Supabase from pausing due to inactivity.
 * Recommend hitting this endpoint every 24 hours using a service like UptimeRobot or cron-job.org.
 * 
 * Target URL: https://<your-domain>/api/health
 */
export async function GET() {
  console.log('Uptime health check hit at:', new Date().toISOString());
  
  return Response.json({ status: "ok" });
}
