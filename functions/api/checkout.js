
const PLANS = {
  silver: 4800,
  gold: 9900,
  platinum: 21000
};

export async function onRequestPost({ request, env }) {
  try {
    if (!env.PAYSTACK_SECRET_KEY || !env.SITE_URL) {
      return Response.json(
        { error: "Payment service is not configured." },
        { status: 503 }
      );
    }

    const { name, email, plan } = await request.json();

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !Object.prototype.hasOwnProperty.call(PLANS, plan)
    ) {
      return Response.json(
        { error: "Please provide valid checkout details." },
        { status: 400 }
      );
    }

    const payment = await fetch(
      "https://api.paystack.co/transaction/initialize",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email.trim(),
          amount: PLANS[plan],
          currency: "USD",
          callback_url: `${env.SITE_URL}/success.html`,
          metadata: {
            customer_name: name.trim(),
            membership_plan: plan,
            membership_days: 30
          }
        })
      }
    );

    const result = await payment.json();

    if (!payment.ok || !result.status || !result.data?.authorization_url) {
      return Response.json(
        { error: "The payment provider could not start checkout." },
        { status: 502 }
      );
    }

    return Response.json({
      authorization_url: result.data.authorization_url
    });

  } catch {
    return Response.json(
      { error: "Unable to start checkout. Please try again." },
      { status: 500 }
    );
  }
}
