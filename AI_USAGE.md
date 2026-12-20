# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): Claude
- What I asked for: Help with the steps to make my GitHub repo and set up the Vite React project, then how to build the Header, VendorCard, MenuItemCard and Footer components.
- What I kept, changed or rejected, and why: I kept the structure of the components but changed the vendor and menu details to my own mahallah. I typed the code myself so I could understand it. I also put the project in C:\reactdev instead of Documents.
- One thing the AI got wrong and how I fixed it: The code it gave was fine, but I put App.jsx, index.css and main.jsx inside src/components by mistake, so the page was blank and Vite said it could not load /src/main.jsx. I sent the error and my file tree to Claude, and I moved the three files back into src.

## Week 2
- Tool(s): Claude
- What I asked for: Help with vendors.js, props, MenuList, state in App, and the order notes feature.
- What I kept, changed or rejected, and why: Kept the structure from the lab sheet. Typed the code myself and changed the dish names and prices to my own.
- One thing the AI got wrong and how I fixed it: It made up the shop details for my Yemeni stall, like the location "Block B", which is not real. I changed the location in vendors.js to match my real mahallah area.

## Week 3
- Tool(s): Claude
- What I asked for: Help with the mock API fetch, the cart with quantities, the checkout form, and the order notes feature.
- What I kept, changed or rejected, and why: Kept the structure from the lab sheet. Typed the code myself and tested each part before committing.
- One thing the AI got wrong and how I fixed it: It gave me only the changed parts of App.jsx, and I could not tell where to put them. I asked for the full file, and it sent the whole App.jsx so I could replace it without mistakes.

## Week 4
- Tool(s): Claude
- What I asked for: Help with custom hooks, cart context, React Router pages, and saving order notes with each order.
- What I kept, changed or rejected, and why: Kept the structure from the lab sheet. Typed the code myself and tested direct links and refresh.
- One thing the AI got wrong and how I fixed it: It put my personal feature (order notes) inside MenuItemCard and CartItem, but the M1 rubric asks for the feature as its own component. I only noticed this when I read the rubric on iTa'LeeM, so I noted it in my report.

## Week 5
- Tool(s): Claude
- What I asked for: Help setting up Firebase, .env.local, AuthProvider, login/register pages, protected routes, and the notes feature for signed-in users.
- What I kept, changed or rejected, and why: Kept the structure from the lab sheet. Typed the code myself and tested register, login, logout and the redirect.
- One thing the AI got wrong and how I fixed it: It told me to test the new routes before I had made all the new files, so Vite said it could not resolve AuthProvider and ProtectedRoute. I checked my file tree and created the missing files.

## Week 6
- Tool(s): Claude
- What I asked for: Help with Firestore setup, seeding, live reads with onSnapshot, placing orders with a batch, change and cancel order, and saving notes inside the order.
- What I kept, changed or rejected, and why: Kept the services layer and structure from the lab sheet. Typed the code myself and tested every step, including changing data in the Firestore console.
- One thing the AI got wrong and how I fixed it: It told me to commit the docs folder using the name docs/m2, but my folder was called M2 and Git did not see the rename. I fixed it with git rm --cached and git add.

## Week 7
- Tool(s): Claude
- What I asked for: Help with user roles, RoleRoute, the vendor application and admin approval, the vendor dashboard, and the Firestore security rules.
- What I kept, changed or rejected, and why: Kept the structure from the lab sheet. Typed the code myself and tested with three accounts (admin, vendor and student) and the Rules Playground.
- One thing the AI got wrong and how I fixed it: My first Rules Playground screenshot used an order from Kafe Mahallah Aminah, not my own shop, and the report needs my own shop's data. Claude pointed this out, so I placed a new order from Bab Al-Yaman and retook the screenshots.
## Week 8
- Tool(s): Claude
- What I asked for: Help with memo, useCallback, useMemo, lazy loading, Vitest tests, Firebase Hosting, and the tested pure functions for my order notes feature.
- What I kept, changed or rejected, and why: Kept the structure from the lab sheet. I did not use the lab sheet's CartProvider starter as it was, because it had no note field and no changeNote, which would break my notes feature. I typed the code myself and ran the tests after each change.
- One thing the AI got wrong and how I fixed it: The lab sheet's CartProvider starter had no note field and no changeNote, so it would have broken my order notes feature. I noticed this before pasting it, kept my own version, and added useCallback and useMemo to it myself.