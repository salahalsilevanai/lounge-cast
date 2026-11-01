module.exports = {
  apps: [
    {
      name: "lounge-cast-ws-server",
      // Path to your server folder and main entry file
      cwd: "./",
      script: "server.js", // Change to index.js or your actual entry point

      // Production resilience settings
      watch: false,
      autorestart: true,
      restart_delay: 2000,
      max_memory_restart: "300M",
      env: {
        NODE_ENV: "production",
        PORT: 3000 // Your local WebSocket port
      }
    },
    {
      name: "cf-tunnel",
      script: "cloudflared",
      // Passes the exact same arguments: tunnel run <name_or_url>
      args: "tunnel run osntogetherextention.alsilevanai.com",
      autorestart: true,
      restart_delay: 5000
    }
  ]
};
