"""
Installment schedule: after checkout, the subscription is wrapped in a
schedule capped at 2 monthly $99 iterations with end_behavior=cancel.
"""
from unittest.mock import patch

import pytest
import stripe

from app.core.config import settings
from app.services.stripe_installments import ensure_installment_schedule

TRIAL_END = 1896134400
PHASE_0 = {
    "items": [{"price": "price_test", "quantity": 1}],
    "start_date": 1893542400,
    "end_date": TRIAL_END,
    "trial_end": TRIAL_END,
}


@pytest.fixture
def stripe_prices(monkeypatch):
    monkeypatch.setattr(settings, "STRIPE_PRICE_ID", "price_test")


def _schedule(end_behavior="release", phases=None):
    # Live create/retrieve return SDK objects without a dict interface (stripe>=15)
    return stripe.SubscriptionSchedule.construct_from(
        {
            "id": "sub_sched_1",
            "end_behavior": end_behavior,
            "phases": phases if phases is not None else [PHASE_0],
        },
        "sk_test_key",
    )


def test_creates_and_caps_schedule_for_fresh_subscription(stripe_prices):
    with patch(
        "app.services.stripe_installments.stripe.SubscriptionSchedule.create"
    ) as create, patch(
        "app.services.stripe_installments.stripe.SubscriptionSchedule.modify"
    ) as modify:
        create.return_value = _schedule()
        ensure_installment_schedule({"id": "sub_9", "schedule": None})

    create.assert_called_once_with(from_subscription="sub_9")
    kwargs = modify.call_args.kwargs
    assert modify.call_args.args == ("sub_sched_1",)
    assert kwargs["end_behavior"] == "cancel"
    # Current (trial) phase preserved, then exactly 2 monthly $99 iterations
    assert kwargs["phases"] == [
        {
            "items": [{"price": "price_test", "quantity": 1}],
            "start_date": PHASE_0["start_date"],
            "end_date": PHASE_0["end_date"],
            "trial_end": TRIAL_END,
        },
        {
            "items": [{"price": "price_test", "quantity": 1}],
            "duration": {"interval": "month", "interval_count": 2},
        },
    ]


def test_already_capped_schedule_is_noop(stripe_prices):
    # Webhook replay after full success: retrieve shows the cap is in place
    with patch(
        "app.services.stripe_installments.stripe.SubscriptionSchedule.retrieve"
    ) as retrieve, patch(
        "app.services.stripe_installments.stripe.SubscriptionSchedule.create"
    ) as create, patch(
        "app.services.stripe_installments.stripe.SubscriptionSchedule.modify"
    ) as modify:
        # Stored schedules come back with computed dates, never request-only params
        retrieve.return_value = _schedule(
            "cancel", [PHASE_0, {"start_date": TRIAL_END, "end_date": TRIAL_END + 5184000}]
        )
        ensure_installment_schedule({"id": "sub_9", "schedule": "sub_sched_1"})

    create.assert_not_called()
    modify.assert_not_called()


def test_existing_uncapped_schedule_gets_capped(stripe_prices):
    # Replay after a partial failure (schedule created, modify never landed)
    with patch(
        "app.services.stripe_installments.stripe.SubscriptionSchedule.retrieve"
    ) as retrieve, patch(
        "app.services.stripe_installments.stripe.SubscriptionSchedule.create"
    ) as create, patch(
        "app.services.stripe_installments.stripe.SubscriptionSchedule.modify"
    ) as modify:
        retrieve.return_value = _schedule()
        ensure_installment_schedule({"id": "sub_9", "schedule": "sub_sched_1"})

    create.assert_not_called()
    assert modify.call_args.kwargs["end_behavior"] == "cancel"


def test_expanded_price_objects_are_flattened(stripe_prices):
    phase = dict(PHASE_0, items=[{"price": {"id": "price_test"}, "quantity": 1}])
    with patch(
        "app.services.stripe_installments.stripe.SubscriptionSchedule.create"
    ) as create, patch(
        "app.services.stripe_installments.stripe.SubscriptionSchedule.modify"
    ) as modify:
        create.return_value = _schedule(phases=[phase])
        ensure_installment_schedule({"id": "sub_9", "schedule": None})

    first_phase = modify.call_args.kwargs["phases"][0]
    assert first_phase["items"] == [{"price": "price_test", "quantity": 1}]
