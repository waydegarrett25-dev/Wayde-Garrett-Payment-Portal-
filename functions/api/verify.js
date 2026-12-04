
const PLANS = {
  silver: 4800,
  gold: 9900,
  platinum: 21000
};

export async function onRequestGet({ request, env }) {
  try {
    const url = new URL(request.url);
    const reference = url.searchParams.get("reference");

    if (!reference || !/^[A-Za-z0-9_-]{5,100}$/.test(reference)) {
      return Response.json(
        { verified: false, error: "Invalid payment reference." },
        { status: 400 }
      );
    }

    if (!env.PAYSTACK_SECRET_KEY) {
      return Response.json(
        { verified: false, error: "Payment verification is not configured." },
        { status: 503 }
      );
    }

    const response = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: {
          Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`
        }
      }
    );

    const result = await response.json();
    const transaction = result.data;

    if (
      !response.ok ||
      !result.status ||
      !transaction ||
      transaction.status !== "success"
    ) {
      return Response.json(
        { verified: false, error: "Payment has not been verified." },
        { status: 400 }
      );
    }

    const plan = transaction.metadata?.membership_plan;
    const expectedAmount = PLANS[plan];

    if (
      !expectedAmount ||
      transaction.currency !== "USD" ||
      transaction.amount !== expectedAmount ||
      transaction.reference !== reference
    ) {
      return Response.json(
        { verified: false, error: "Payment details could not be validated." },
        { status: 400 }
      );
    }

    return Response.json({
      verified: true,
      reference: transaction.reference,
      plan,
      amount: transaction.amount / 100,
      currency: transaction.currency,
      customer_email: transaction.customer?.email
    });

  } catch {
    return Response.json(
      { verified: false, error: "Unable to verify payment." },
      { status: 500 }
    );
  }
}
