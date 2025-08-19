const fs = require('fs');
module.exports = ({ env }) => ({
  connection: {
    client: 'postgres',
    connection: {
      host: env('RDS_HOSTNAME', ''),
      port: env.int('RDS_PORT', undefined),
      database: env('RDS_DB_NAME', ''),
      user: env('RDS_USERNAME', ''),
      password: env('RDS_PASSWORD', ''),
      ssl: true && {
        ca: fs.readFileSync('./ap-northeast-1-bundle.pem').toString(),
        rejectUnauthorized: env.bool(
          'DATABASE_SSL_REJECT_UNAUTHORIZED',
          true
        ),
      },
    },
    debug: false,
  },
});

