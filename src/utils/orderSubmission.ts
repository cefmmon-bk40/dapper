import type { GoogleSheetsOrderPayload } from './pricing';

export interface OrderSubmissionResult {
  success: boolean;
  orderRef: string;
  syncedToSheets: boolean;
  payload: GoogleSheetsOrderPayload;
  error?: string;
}

export async function submitOrderToDapper(
  payload: GoogleSheetsOrderPayload
): Promise<OrderSubmissionResult> {
  // Optional direct client-side Google Apps Script webhook if configured via VITE_GOOGLE_SHEETS_WEBHOOK_URL
  const clientWebhookUrl = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL;

  try {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({}));
      throw new Error(errorBody.error || `Order API error (${response.status})`);
    }

    const data = await response.json();
    let syncedToSheets = Boolean(data.syncedToSheets);

    if (!syncedToSheets && clientWebhookUrl) {
      await fetch(clientWebhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });
      syncedToSheets = true;
    }

    return {
      success: true,
      orderRef: data.orderRef || payload.orderRef,
      syncedToSheets,
      payload,
    };
  } catch (err) {
    // If client webhook is configured even if local endpoint failed, attempt direct push
    if (clientWebhookUrl) {
      try {
        await fetch(clientWebhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify(payload),
        });
        return {
          success: true,
          orderRef: payload.orderRef,
          syncedToSheets: true,
          payload,
        };
      } catch {
        // Fall through to error return
      }
    }

    return {
      success: false,
      orderRef: payload.orderRef,
      syncedToSheets: false,
      payload,
      error: err instanceof Error ? err.message : 'Erreur lors de la soumission.',
    };
  }
}
