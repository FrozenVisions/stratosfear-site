# Sold sync

This is a design only. Nothing in this shop writes to eBay.

## What “sold” means

A record is sold here only after Stripe says the Checkout Session is paid. The success page is not the signal. The Worker handles `checkout.session.completed` and `checkout.session.async_payment_succeeded`, and it marks the record sold only when `payment_status` is `paid`. A failed or unpaid session leaves the listing for sale.

The webhook signature is checked with the `whsec_` signing secret before any of that runs.

## What the shop does

1. The session metadata lists the eBay item ids that were paid for.
2. Each of those rows is marked `sold` in the shop’s own stock.
3. The same ids are returned as `ebayEndQueue`: a flag that the eBay listing should be ended.
4. The product note says the listing is flagged and that no eBay write has been made.

Auctions are not in a Stripe basket. They stay as Bid on eBay, so they are never marked sold by this path.

## What a later job would do

A separate, explicit job could read `ebayEndQueue` and end those eBay listings through the eBay API. That job does not exist. It must not be implied by a successful card payment. Ending a listing is a write to eBay and needs Chris’s go-ahead, an eBay token, and a check that the same item id is still the copy that was paid for.

Until that job exists, a sale on this site and the eBay listing can both look active. The shop must keep showing the row as sold so it cannot be bought twice here, and the queue is the reminder to end it on eBay by hand or by that future job.

## What stays off

Checkout itself stays switched off on the live site until a test payment on the Whole Lotta Vinyl Stripe **test** account has been seen. Live secret keys are refused by the Worker.
