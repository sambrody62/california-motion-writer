"""
Installment plan: $499 at checkout, then exactly 2 monthly $99 payments.

The checkout subscription starts on a trial so today's invoice is the setup
fee only; a subscription schedule caps the $99 price at a 2-month phase and
cancels itself, after which paid_in_full keeps the user entitled.
"""
import stripe

from app.core.config import settings

TRIAL_PERIOD_DAYS = 30
INSTALLMENT_MONTHS = 2


def _phase_items(phase: dict) -> list:
    items = []
    for item in phase.get("items") or []:
        price = item.get("price")
        if isinstance(price, dict):
            price = price.get("id")
        items.append({"price": price, "quantity": item.get("quantity", 1)})
    return items


def ensure_installment_schedule(sub_obj: dict) -> None:
    """Cap the subscription at INSTALLMENT_MONTHS monthly $99 payments, then cancel.

    Idempotent: webhook replays after a partial failure re-run safely.
    Sync (stripe SDK) — call via asyncio.to_thread.
    """
    schedule_id = sub_obj.get("schedule")
    # .to_dict(): stripe>=15 SDK objects have no dict interface (.get crashes)
    if schedule_id:
        schedule = stripe.SubscriptionSchedule.retrieve(schedule_id).to_dict()
    else:
        schedule = stripe.SubscriptionSchedule.create(from_subscription=sub_obj["id"]).to_dict()
    if schedule.get("end_behavior") == "cancel" and len(schedule.get("phases") or []) >= 2:
        return

    phase0 = schedule["phases"][0]
    current_phase = {
        "items": _phase_items(phase0),
        "start_date": phase0["start_date"],
        "end_date": phase0["end_date"],
    }
    if phase0.get("trial_end"):
        current_phase["trial_end"] = phase0["trial_end"]
    stripe.SubscriptionSchedule.modify(
        schedule["id"],
        end_behavior="cancel",
        phases=[
            current_phase,
            {
                "items": [{"price": settings.STRIPE_PRICE_ID, "quantity": 1}],
                # 2 months of a monthly price = exactly 2 installment invoices
                # (phases[].iterations was removed in Stripe API 2025-03-31)
                "duration": {"interval": "month", "interval_count": INSTALLMENT_MONTHS},
            },
        ],
    )
