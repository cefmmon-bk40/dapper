import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import type { GoogleSheetsOrderPayload } from './src/utils/pricing';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// In-memory store for session order verification
const recentOrders: GoogleSheetsOrderPayload[] = [];

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, boutique: 'DAPPER' });
  });

  app.get('/api/orders', (_req, res) => {
    res.json({ orders: recentOrders });
  });

  app.post('/api/orders', async (req, res) => {
    const body = req.body as Partial<GoogleSheetsOrderPayload>;

    if (
      !body ||
      !body.customerName ||
      !body.phone ||
      !body.wilaya ||
      !body.deliveryType ||
      !body.product ||
      typeof body.totalPrice !== 'number'
    ) {
      res.status(400).json({ error: 'Champs de commande incomplets.' });
      return;
    }

    const payload: GoogleSheetsOrderPayload = {
      boutique: 'DAPPER',
      orderRef: body.orderRef || `#DAP-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: String(body.customerName).trim(),
      phone: String(body.phone).trim(),
      wilaya: String(body.wilaya).trim(),
      deliveryType: body.deliveryType,
      product: String(body.product).trim(),
      color: String(body.color || 'Standard').trim(),
      size: String(body.size || 'M').trim(),
      quantity: Number(body.quantity) || 1,
      shippingCost: Number(body.shippingCost) || 0,
      totalPrice: Number(body.totalPrice),
      timestamp: body.timestamp || new Date().toISOString(),
      communeNote: String(body.communeNote || '').trim(),
    };

    recentOrders.unshift(payload);
    if (recentOrders.length > 100) {
      recentOrders.pop();
    }

    let syncedToSheets = false;
    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        const sheetRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        syncedToSheets = sheetRes.ok;
      } catch (err) {
        console.error('Google Sheets webhook error:', err);
      }
    }

    res.status(200).json({
      success: true,
      orderRef: payload.orderRef,
      syncedToSheets,
      order: payload,
    });
  });

  if (isProduction) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DAPPER server running on http://localhost:${PORT}`);
  });
}

startServer();
