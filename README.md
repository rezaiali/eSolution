# eSolution UI (Next.js)

This project is a small e-commerce used by AI, the following are the prompts:

- Create a NextJS project that has a menu bar on the left, a search bar on the top and chat bar on the right and in the middle is a place holder for each page to be loaded. The theme and the color of the porject can be customized

- now, move the "collapse" word on the top of the manu bar and change it to an hamburger button icon

- now, make the whole pages responsive so different view can see the pages

- In the responsive mode, the chat bar is missing, make that collapsiable and when is uncollapsed the menu bar is collapsed, and when the manu bar is uncollapsed the chat bat is collapsed

- In the responsive mode, when the chat bar is uncollapsed there is nothing. modify it that when the chat bar is uncollapsed the chat bar is visible

- add a new page to show a list of items. The placeholder for each item be a square shape which has three rows, the bigger row is going to show the image, the second row the name and the last row the price of the item

- now, Do the following:
  1- Modify the products page to have a sort functionality
  2- By clicking on the product card it goes to the product details page
  3- Create a product details, which on the top page has the name of the product, after the name is the place holder of the product picture or pirctures, then two other section for the description of the product

-now do the following changes:
1- modify the products page that when a user hovering on the image a "+" indicates to add into purchase list
2- Add another page shows the list of items a user added to the list. If there is not item, show the list is empty. If there is at least one item, a buy button will be enabled to do the buying proess

A minimal Next.js project demonstrating a three-column layout:

- Left: menu bar
- Top: search + theme controls
- Right: chat bar
- Center: page placeholder area

To run locally:

```powershell
cd C:\WorkingFolder\Online_Learning\Program\UI\eSolution
npm install next react react-dom
npm run dev
```

Open http://localhost:3000

Theme colors can be changed from the top bar (Primary and Background color pickers). This is a scaffold — you can swap the placeholder components for your real UI.
