// ---------------------------------------------------------------------------
// Mock API Router
// ---------------------------------------------------------------------------
// This file stands in for a real backend. Every call made through `apiFetch`
// is intercepted here and answered with hardcoded, in-memory data after a
// simulated network delay. Nothing in this file ever leaves the browser.
//
// To change what the UI shows:
//   - Edit `mockCategories` / `mockProducts` / `mockNews` below.
//   - Add a new route by adding another `match()` block in `apiFetch`.
// ---------------------------------------------------------------------------

const DELAY_MS = 350;

function delay(ms = DELAY_MS) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

// ---------------------------------------------------------------------------
// Mock data
// ---------------------------------------------------------------------------

export let mockCategories = [
  {
    id: "cat-street",
    name: "Street Bikes",
    tagline: "Everyday Commuters",
    image: "/cat1.jpg",
  },
  {
    id: "cat-sport",
    name: "Sport Series",
    tagline: "Track-Bred Performance",
    image: "/cat2.jpg",
  },
  {
    id: "cat-scooter",
    name: "Scooters",
    tagline: "City Cruisers",
    image: "/cat3.jpg",
  },
  {
    id: "cat-adventure",
    name: "Adventure",
    tagline: "Built For Distance",
    image: "/cat4.jpg",
  },
];

export let mockProducts = [
  {
    id: "prod-vantra-150",
    name: "Vantra 150",
    category: "cat-street",
    categoryName: "Street Bikes",
    price: 695000,
    currency: "LKR",
    image: "/pro1.jpg",
    tagline: "Sharp handling with a relaxed everyday seating position.",
    stock: "in-stock",
    colors: [
      { name: "Racing Red", hex: "#e23428" },
      { name: "Matte Black", hex: "#2b2f35" },
      { name: "Arctic White", hex: "#f2f1ed" },
    ],
    specs: {
      Engine: "149cc, Air-Cooled, SOHC",
      Power: "12.5 PS @ 7500 rpm",
      Transmission: "5-Speed Manual",
      "Fuel Capacity": "12 L",
      "Kerb Weight": "132 kg",
      "Braking Front": "Disc",
    },
  },
  {
    id: "prod-corsara-rr",
    name: "Corsara RR",
    category: "cat-sport",
    categoryName: "Sport Series",
    price: 1180000,
    currency: "LKR",
    image: "/pro2.jpg",
    tagline: "Aggressive fairing and a liquid-cooled engine for the track-curious.",
    stock: "low-stock",
    colors: [
      { name: "Circuit Amber", hex: "#f2a93b" },
      { name: "Stealth Grey", hex: "#4a5059" },
    ],
    specs: {
      Engine: "155cc, Liquid-Cooled, DOHC",
      Power: "18.4 PS @ 10000 rpm",
      Transmission: "6-Speed Manual",
      "Fuel Capacity": "11 L",
      "Kerb Weight": "137 kg",
      "Braking Front": "Disc, ABS",
    },
  },
  {
    id: "prod-glide-125",
    name: "Glide 125",
    category: "cat-scooter",
    categoryName: "Scooters",
    price: 545000,
    currency: "LKR",
    image: "/pro3.jpg",
    tagline: "Automatic city scooter with under-seat storage and low running costs.",
    stock: "in-stock",
    colors: [
      { name: "Ocean Blue", hex: "#5aaad2" },
      { name: "Arctic White", hex: "#f2f1ed" },
      { name: "Matte Black", hex: "#2b2f35" },
    ],
    specs: {
      Engine: "124cc, Air-Cooled, Fuel Injected",
      Power: "8.9 PS @ 6500 rpm",
      Transmission: "CVT Automatic",
      "Fuel Capacity": "5.5 L",
      "Kerb Weight": "104 kg",
      "Braking Front": "Drum",
    },
  },
  {
    id: "prod-trekwell-160",
    name: "Trekwell 160",
    category: "cat-adventure",
    categoryName: "Adventure",
    price: 985000,
    currency: "LKR",
    image: "/pro1.jpg",
    tagline: "Upright ergonomics and long-travel suspension for broken roads.",
    stock: "out-stock",
    specs: {
      Engine: "163cc, Air-Cooled, SOHC",
      Power: "14.2 PS @ 8000 rpm",
      Transmission: "5-Speed Manual",
      "Fuel Capacity": "13 L",
      "Kerb Weight": "142 kg",
      "Braking Front": "Disc",
    },
  },
  {
    id: "prod-vantra-fi",
    name: "Vantra 150 FI",
    category: "cat-street",
    categoryName: "Street Bikes",
    price: 745000,
    currency: "LKR",
    image: "/pro1.jpg",
    tagline: "Fuel-injected variant of the Vantra with sharper throttle response.",
    stock: "in-stock",
    specs: {
      Engine: "149cc, Air-Cooled, Fuel Injected",
      Power: "13.1 PS @ 7500 rpm",
      Transmission: "5-Speed Manual",
      "Fuel Capacity": "12 L",
      "Kerb Weight": "134 kg",
      "Braking Front": "Disc",
    },
  },
  {
    id: "prod-corsara-125",
    name: "Corsara 125",
    category: "cat-sport",
    categoryName: "Sport Series",
    price: 780000,
    currency: "LKR",
    image: "/pro2.jpg",
    tagline: "Entry point into the Corsara line without the full-fairing price tag.",
    stock: "in-stock",
    specs: {
      Engine: "125cc, Liquid-Cooled, SOHC",
      Power: "11.8 PS @ 8500 rpm",
      Transmission: "5-Speed Manual",
      "Fuel Capacity": "10 L",
      "Kerb Weight": "118 kg",
      "Braking Front": "Disc",
    },
  },
];

export let mockNews = [
  {
    id: "news-1",
    title: "Real Roads, Real Riders: The Mileage Challenge Results",
    date: "2026-02-10",
    excerpt:
      "Riders across the island logged their daily commutes for a month to see how far a single tank could really go.",
    image: "/cat1.jpg",
  },
  {
    id: "news-2",
    title: "Everyday Benefits of Choosing a City Scooter",
    date: "2025-12-05",
    excerpt:
      "Fuel costs, parking, and maintenance: why more commuters are switching to automatics for the daily grind.",
    image: "/cat3.jpg",
  },
  {
    id: "news-3",
    title: "Adventure Series: What Long-Travel Suspension Actually Changes",
    date: "2025-12-05",
    excerpt:
      "A closer look at how ground clearance and suspension travel affect ride quality on unpaved roads.",
    image: "/cat4.jpg",
  },
];

const mockGallery = [
  "/cat1.jpg",
  "/cat2.jpg",
  "/cat3.jpg",
  "/cat4.jpg",
  "/pro1.jpg",
  "/pro2.jpg",
  "/pro3.jpg",
  "/cat2.jpg",
];

let mockUser = null; // set after "login"
let mockTestRides = [];
let mockSubscribers = [];

const MOCK_CREDENTIALS = {
  email: "admin@velocitymoto.lk",
  password: "admin123",
};

// ---------------------------------------------------------------------------
// Router
// ---------------------------------------------------------------------------

let idCounter = 1000;

/**
 * apiFetch(path, options)
 * Drop-in replacement for `fetch` used everywhere in the app. Every route
 * below mirrors what a real REST endpoint would look like, so swapping this
 * file out for real network calls later requires no changes elsewhere.
 */
export async function apiFetch(path, options = {}) {
  const method = (options.method || "GET").toUpperCase();
  const body = options.body ? JSON.parse(options.body) : undefined;

  await delay();

  // ---- categories ----------------------------------------------------
  if (path === "/api/categories" && method === "GET") {
    return ok(clone(mockCategories));
  }

  // ---- products --------------------------------------------------------
  if (path.startsWith("/api/products") && method === "GET") {
    const url = new URL(path, "https://mock.local");
    const category = url.searchParams.get("category");
    const search = url.searchParams.get("q");
    let results = clone(mockProducts);
    if (category && category !== "all") {
      results = results.filter((p) => p.category === category);
    }
    if (search) {
      const term = search.toLowerCase();
      results = results.filter((p) => p.name.toLowerCase().includes(term));
    }
    return ok(results);
  }

  const singleProductMatch = path.match(/^\/api\/products\/([^/]+)$/);
  if (singleProductMatch && method === "GET") {
    const product = mockProducts.find((p) => p.id === singleProductMatch[1]);
    if (!product) return notFound("Product not found");
    return ok(clone(product));
  }

  if (path === "/api/products" && method === "POST") {
    const newProduct = {
      id: `prod-${idCounter++}`,
      stock: "in-stock",
      currency: "LKR",
      specs: {},
      image: "/pro1.jpg",
      ...body,
    };
    mockProducts = [newProduct, ...mockProducts];
    return ok(clone(newProduct), 201);
  }

  if (singleProductMatch && method === "PUT") {
    const idx = mockProducts.findIndex((p) => p.id === singleProductMatch[1]);
    if (idx === -1) return notFound("Product not found");
    mockProducts[idx] = { ...mockProducts[idx], ...body };
    return ok(clone(mockProducts[idx]));
  }

  if (singleProductMatch && method === "DELETE") {
    const idx = mockProducts.findIndex((p) => p.id === singleProductMatch[1]);
    if (idx === -1) return notFound("Product not found");
    const [removed] = mockProducts.splice(idx, 1);
    return ok(clone(removed));
  }

  // ---- test rides ------------------------------------------------------
  if (path === "/api/test-rides" && method === "POST") {
    const booking = {
      id: `ride-${idCounter++}`,
      createdAt: new Date().toISOString(),
      ...body,
    };
    mockTestRides = [booking, ...mockTestRides];
    return ok(clone(booking), 201);
  }

  if (path === "/api/test-rides" && method === "GET") {
    return ok(clone(mockTestRides));
  }

  // ---- finance / EMI estimate -----------------------------------------
  if (path === "/api/finance/estimate" && method === "POST") {
    const { price = 0, downPaymentPercent = 20, tenureMonths = 36 } = body || {};
    const ANNUAL_RATE = 0.14; // flat mock rate used purely for illustration
    const downPayment = Math.round((price * downPaymentPercent) / 100);
    const loanAmount = price - downPayment;
    const monthlyRate = ANNUAL_RATE / 12;
    const monthlyInstallment =
      loanAmount > 0
        ? Math.round(
            (loanAmount * monthlyRate) /
              (1 - Math.pow(1 + monthlyRate, -tenureMonths))
          )
        : 0;
    const totalPayable = monthlyInstallment * tenureMonths + downPayment;

    return ok({
      price,
      downPayment,
      loanAmount,
      tenureMonths,
      monthlyInstallment,
      totalPayable,
      annualRate: ANNUAL_RATE,
    });
  }

  // ---- newsletter --------------------------------------------------------
  if (path === "/api/newsletter" && method === "POST") {
    if (!body?.email) return fail("Email is required", 422);
    mockSubscribers = [...new Set([...mockSubscribers, body.email])];
    return ok({ email: body.email, subscribed: true }, 201);
  }

  // ---- news --------------------------------------------------------
  if (path === "/api/news" && method === "GET") {
    return ok(clone(mockNews));
  }

  // ---- gallery -------------------------------------------------------
  if (path === "/api/gallery" && method === "GET") {
    return ok(clone(mockGallery));
  }

  // ---- auth ------------------------------------------------------------
  if (path === "/api/auth/login" && method === "POST") {
    if (
      body?.email === MOCK_CREDENTIALS.email &&
      body?.password === MOCK_CREDENTIALS.password
    ) {
      mockUser = { name: "Admin", email: body.email, role: "admin" };
      return ok({ token: "mock-token-123", user: mockUser });
    }
    return fail("Invalid email or password", 401);
  }

  if (path === "/api/auth/me" && method === "GET") {
    if (!mockUser) return fail("Not authenticated", 401);
    return ok(mockUser);
  }

  if (path === "/api/auth/logout" && method === "POST") {
    mockUser = null;
    return ok({ success: true });
  }

  return notFound(`No mock route for ${method} ${path}`);
}

function ok(data, status = 200) {
  return { status, ok: true, json: async () => data };
}

function fail(message, status = 400) {
  return { status, ok: false, json: async () => ({ message }) };
}

function notFound(message) {
  return fail(message, 404);
}
