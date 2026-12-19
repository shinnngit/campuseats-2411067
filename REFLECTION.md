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

## Week 7

**1. One rule explained (creating an order)**
allow create: if signedIn()
  && request.resource.data.studentUid == request.auth.uid
  && request.resource.data.status == 'Received'
  && request.resource.data.vendorOwnerUid == vendorOwner(request.resource.data.vendorId);

signedIn() means only logged-in users can create an order, so guests are blocked. The studentUid in the new order must be the same as the logged-in user's uid, so a student cannot place an order in someone else's name. The status must be 'Received', so nobody can create an order that is already 'Ready' or 'Collected'. The last line calls vendorOwner() to look up the shop in the vendors collection, and the vendorOwnerUid in the order must match that shop's real owner. This stops someone writing a fake owner on the order. If any one condition is false, Firestore rejects the whole write.

**2. Who can read and write what**
- users: a user can read their own profile, and an admin can read all. A new user can create only their own profile and only with the role student. A user can update their own profile but cannot change their role. Only an admin can change roles or delete.
- vendors: anyone can read approved shops. The owner and the admin can also read unapproved ones. A user can create a shop only for themselves with approved set to false. The owner can update their shop but cannot change approved or ownerUid. The admin can do everything, including approving and deleting.
- menu: anyone can read. Only the shop owner or an admin can write (add, edit, delete).
- orders: the student, the vendor owner and the admin can read. A student can create an order only for themselves. The vendor owner can update only the status field. The student can change only pickupTime or cancel, and only while the status is Received.

**3. Why hiding buttons in React is not enough**
Hiding the vendor buttons only changes what the page shows. Anyone can open F12, or use their own code, and call Firestore directly with their login. So a student could still try to update a menu price even without seeing the button. What really stops it is the security rules, because Google checks them on every request on the server. For the menu, the rule only allows a write if the user is the shop owner or an admin, so a student gets permission-denied. I tested this in the Rules Playground.