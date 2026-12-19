# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

 Imperative: I write every step for the browser. Declarative: I describe what the UI should look like and React does the steps.

2. Why must a component name start with a capital letter?

Lowercase names are treated as normal HTML tags, so React won't see it as my component.

3. What does a fragment <>...</> do, and why not just use a <div>?

It groups elements under one parent without adding an extra element to the page.

4. Name one benefit of splitting the UI into small components.
I can reuse them, and fix a bug in one place only.

## Week 6

**1. What happens when I click Place order**
When I click Place order, handleSubmit in CheckoutForm.jsx checks the form with validate(). If there are no errors it calls onPlaceOrder(values), which is handlePlaceOrder in CartPage.jsx. That function calls placeOrders(user, cart, details) in services/orders.js. It groups the cart lines by vendorId and writes one order per vendor with writeBatch and batch.set(), with status "Received" and serverTimestamp(). After batch.commit() finishes, CartPage calls clearCart() and navigate('/orders'). On the Orders page, useMyOrders uses subscribeToMyOrders, which is an onSnapshot listener filtered by studentUid. Firestore pushes the new orders to that listener, and it updates the state and the screen. I never call setOrders myself because the listener does it every time the data changes.

**2. Why orders is a top-level collection**
One cart can have items from two vendors, so one checkout makes more than one order. If orders were inside each vendor, I could not easily show all of one student's orders together, because I would have to look in every vendor. A top-level orders collection lets me do one query with where('studentUid', '==', uid). Each order also copies vendorName and each item's name and price. Firestore has no joins, so storing only IDs would need extra reads. Copying also keeps the order correct later, because if the shop changes a price or removes a dish, my old order should still show what I really ordered and paid.

**3. My personal feature (Order notes per item)**
The notes are stored in the orders collection, at orders/{orderId}, inside the items array. Each item has a note field next to itemId, name, price and qty. It is written in placeOrders in services/orders.js with the line: note: note ?? ''
It is read and shown in OrdersPage.jsx with this line:
{i.note && <span> — Note: {i.note}</span>}
I can see the note in the order document in the Firestore console.