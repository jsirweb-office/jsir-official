import { buffer } from 'micro';
import stripe from '../../../lib/stripe';
import { query } from '../../../lib/db';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const buf = await buffer(req);
  const sig = req.headers['stripe-signature'];

  let event;
  try {
    event = stripe.webhooks.constructEvent(buf, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).json({ error: 'Webhook signature verification failed' });
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object;
        if (session.mode === 'subscription' && session.subscription) {
          const subscription = await stripe.subscriptions.retrieve(session.subscription);
          await query(
            `UPDATE membership_users
             SET stripe_subscription_id = ?,
                 subscription_status = 'active',
                 current_period_end = ?,
                 status = 'active'
             WHERE stripe_customer_id = ?`,
            [
              subscription.id,
              new Date(subscription.current_period_end * 1000),
              session.customer,
            ]
          );
        }
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object;
        await query(
          `UPDATE membership_users
           SET subscription_status = ?,
               current_period_end = ?
           WHERE stripe_customer_id = ?`,
          [
            subscription.status,
            new Date(subscription.current_period_end * 1000),
            subscription.customer,
          ]
        );
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object;
        await query(
          `UPDATE membership_users
           SET subscription_status = 'canceled',
               stripe_subscription_id = NULL
           WHERE stripe_customer_id = ?`,
          [subscription.customer]
        );
        break;
      }

      default:
        break;
    }

    return res.status(200).json({ received: true });
  } catch (error) {
    console.error('Webhook processing error:', error);
    return res.status(500).json({ error: 'Webhook processing failed' });
  }
}
