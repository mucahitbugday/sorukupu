import 'reflect-metadata';
import app from './app';
import { AppDataSource } from './config/data-source';

const DEFAULT_PORT = 3000;
const MAX_PORT_RETRIES = 10;

const parsePort = (value: string | undefined): number => {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : DEFAULT_PORT;
};

const startServer = (port: number, retriesLeft: number): void => {
  const server = app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
  });

  server.on('error', (error: NodeJS.ErrnoException) => {
    if (error.code === 'EADDRINUSE' && retriesLeft > 0) {
      const nextPort = port + 1;
      console.warn(
        `⚠️ Port ${port} kullanımda. ${nextPort} portu deneniyor...`
      );
      startServer(nextPort, retriesLeft - 1);
      return;
    }

    console.error('❌ Server başlatılamadı:', error.message);
    process.exit(1);
  });
};

// TypeORM bağlantısını başlat
AppDataSource.initialize()
  .then(() => {
    console.log('✅ TypeORM bağlantısı başarılı');
    const initialPort = parsePort(process.env.PORT);
    startServer(initialPort, MAX_PORT_RETRIES);
  })
  .catch((error) => {
    console.error('❌ TypeORM bağlantı hatası:', error);
    process.exit(1);
  });