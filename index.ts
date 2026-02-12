import { serve } from "bun";

const PORT = 3000;

const products = [
  { id: 1, name: "Spinnerbait", price: 12.99 },
  { id: 2, name: "Crankbait", price: 9.99 },
  { id: 3, name: "Topwater Buzzbait", price: 14.49 },
  { id: 4, name: "Rubber Worm 7 inch", price: 6.99 },
  { id: 5, name: "Jig Head Assortment", price: 11.99 },
  { id: 6, name: "Frog Lure", price: 13.99 },
  { id: 7, name: "Swimbait Shad", price: 15.99 },
  { id: 8, name: "Chatterbait", price: 12.49 },
  { id: 9, name: "Tube Jig", price: 8.99 },
  { id: 10, name: "Inline Spinner", price: 10.99 },
  { id: 11, name: "Jerkbait Minnow", price: 16.99 },
  { id: 12, name: "Plastic Crawfish", price: 7.49 },
  { id: 13, name: "Popper Bait", price: 11.49 },
  { id: 14, name: "Ned Rig Kit", price: 9.99 },
  { id: 15, name: "Flipping Jig", price: 13.49 },
  { id: 16, name: "Spook Walker", price: 12.99 },
  { id: 17, name: "Grub Tail 4 inch", price: 5.99 },
  { id: 18, name: "Carolina Rig Setup", price: 14.99 },
  { id: 19, name: "Drop Shot Worm", price: 7.99 },
  { id: 20, name: "Blade Bait", price: 10.49 },
];

serve({
  fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/products") {
      return new Response(JSON.stringify(products), {
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response("Not Found", { status: 404 });
  },
  port: PORT,
});

console.log(`Bun API running on http://localhost:${PORT}`);
