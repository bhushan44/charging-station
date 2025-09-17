module.exports = {
  apps: [
    {
      name: 'bx-be-nestjs',
      script: 'npm', // Path to the compiled file
      args: 'run start', // Command to run the app
      autorestart: true,
      watch: false, // Set true in dev, false in prod
    },
  ],
};
