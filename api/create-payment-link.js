export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    amountCents,
    description = 'Precision Sequence Research Order',
    lineItems = [],
    promoCode = '',
  } = req.body || {};

  if (!amountCents || amountCents < 1) {
    return res.status(400).json({ error: 'Valid amountCents required' });
  }

  const accessToken = process.env.SQUARE_ACCESS_TOKEN;
  const locationId = process.env.SQUARE_LOCATION_ID;

  if (!accessToken || !locationId) {
    return res.status(500).json({ error: 'Square credentials not configured on server' });
  }

  const idempotencyKey = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

  // Build order line items if provided
  const orderLineItems = lineItems.map((item) => ({
    name: item.name || 'Research Item',
    quantity: String(item.qty || 1),
    base_price_money: {
      amount: Math.round(item.unitPriceCents || 0),
      currency: 'USD',
    },
    note: item.size || undefined,
  })).filter((item) => item.base_price_money.amount > 0);

  const orderNote = promoCode
    ? `Promo code used: ${promoCode}`
    : undefined;

  const payload = {
    idempotency_key: idempotencyKey,
    checkout_options: {
      ask_for_shipping_address: false,
      accepted_payment_methods: {
        apple_pay: true,
        google_pay: true,
        afterpay_clearpay: true,
        cash_app_pay: true,
      },
    },
  };

  if (orderLineItems.length > 0) {
    payload.order = {
      location_id: locationId,
      line_items: orderLineItems,
      pricing_options: {
        auto_apply_discounts: false,
        auto_apply_taxes: false,
      },
      note: orderNote,
    };
  } else {
    payload.quick_pay = {
      name: description + (promoCode ? ` (${promoCode})` : ''),
      price_money: {
        amount: Math.round(amountCents),
        currency: 'USD',
      },
      location_id: locationId,
    };
  }

  try {
    const response = await fetch('https://connect.squareup.com/v2/online-checkout/payment-links', {
      method: 'POST',
      headers: {
        'Square-Version': '2024-10-17',
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Square API error:', data);
      return res.status(response.status).json({ error: data.errors || 'Failed to create payment link' });
    }

    const url = data.payment_link?.url;
    if (!url) {
      return res.status(500).json({ error: 'No payment URL returned' });
    }

    return res.status(200).json({ url });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error creating payment link' });
  }
}
