"""
Installment plan: $499 at checkout, then exactly 2 monthly $99 payments.

The checkout subscription starts on a trial so today's invoice is the setup
fee only; a subscription schedule caps the $99 price at 2 iterations and
cancels itself, after which paid_in_full keeps the user entitled.
"""

TRIAL_PERIOD_DAYS = 30
INSTALLMENT_ITERATIONS = 2
