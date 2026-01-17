const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const excelPath = path.join(__dirname, '..', 'products.xlsx');

// New Products Data
const newProducts = [
    {
        name: "Atlas A5 Book Exercise 120Pgs (=) Single Ruled",
        price: 125.00,
        description: "A5-sized exercise book with 120 pages, single ruled lines for writing practice.",
        sku: "PF0013301",
        keywords: "exercise book, A5, single ruled, 120 pages, notebook"
    },
    {
        name: "Atlas A5 Book Exercise 80Pgs (=) Single Ruled",
        price: 80.00,
        description: "A5 exercise notebook, 80 pages, single ruled.",
        sku: "PF0013048",
        keywords: "exercise book, A5, single ruled, 80 pages"
    },
    {
        name: "Atlas Pen Chooty T Blue",
        price: 25.00,
        description: "Blue Chooty T model ballpoint pen.",
        sku: "WF2032401",
        keywords: "pen, Chooty T, blue, ballpoint"
    },
    {
        name: "Atlas Max pen Blue",
        price: 25.00,
        description: "Max series blue ink pen.",
        sku: "WF2272401",
        keywords: "Max pen, blue, ballpoint"
    },
    {
        name: "Atlas Chooty Blue Pen",
        price: 35.00,
        description: "Standard Chooty blue pen.",
        sku: "WF2002404",
        keywords: "Chooty pen, blue"
    },
    {
        name: "Atlas Max pen Black",
        price: 25.00,
        description: "Max pen in black ink.",
        sku: "WF2272402",
        keywords: "Max pen, black"
    },
    {
        name: "Atlas Pen Chooty T Black",
        price: 25.00,
        description: "Black Chooty T pen.",
        sku: "WF2032402",
        keywords: "Chooty T, black pen"
    },
    {
        name: "Atlas Eraser Fancy",
        price: 50.00,
        description: "Fancy designed eraser for clean corrections.",
        sku: "WF7140301",
        keywords: "eraser, fancy"
    },
    {
        name: "Homerun Book Exe (=) 80pg",
        price: 70.00,
        description: "Homerun brand 80-page exercise book, single ruled.",
        sku: "PF0013063",
        keywords: "Homerun, exercise book, 80 pages"
    },
    {
        name: "Atl lmo Ruler 6” Precise(Medium)",
        price: 0,
        description: "6-inch precise medium ruler, likely LMO model.",
        sku: "WF7080107",
        keywords: "ruler, 6 inch, precise, medium"
    },
    {
        name: "Atlas A4 Book CR 120Pgs (=) Single Ruled",
        price: 250.00,
        description: "A4 center-ruled exercise book, 120 pages single ruled.",
        sku: "PF0033301-B",
        keywords: "A4 book, CR, single ruled, 120 pages"
    },
    {
        name: "Atlas Max pen Red",
        price: 25.00,
        description: "Max pen with red ink.",
        sku: "WF2272403",
        keywords: "Max pen, red"
    },
    {
        name: "Homerun 12 Colour Pencil",
        price: 0,
        description: "Set of 12 colored pencils from Homerun.",
        sku: "WF7050207-1",
        keywords: "color pencils, 12 colors, Homerun"
    },
    {
        name: "Atlas SparX Crayon 12 colours",
        price: 0,
        description: "SparX series wax crayons, 12 colors.",
        sku: "TT0260601",
        keywords: "crayons, SparX, 12 colors"
    },
    {
        name: "Atlas Water colour cake 12 Colours",
        price: 0,
        description: "Watercolor cake set with 12 colors.",
        sku: "TT0390104",
        keywords: "watercolor, cake, 12 colors"
    },
    {
        name: "Homerun 6 Colour Pencil",
        price: 0,
        description: "Homerun 6-color pencil set.",
        sku: "WF7050104",
        keywords: "color pencils, 6 colors, Homerun"
    },
    {
        name: "Atl SFY Exam Writer pencil 12pkt – 0280",
        price: 0,
        description: "12-pack exam writer pencils.",
        sku: "WF7043101",
        keywords: "pencils, exam writer, 12 pack"
    },
    {
        name: "Atl Water Bottle Aqua 850ml-0040",
        price: 0,
        description: "850ml aqua water bottle.",
        sku: "WF9001309",
        keywords: "water bottle, 850ml"
    },
    {
        name: "Atl Water Bottle Kids Design 600ml-0040",
        price: 0,
        description: "Kids 600ml design water bottle.",
        sku: "WF9001308",
        keywords: "kids water bottle, 600ml"
    }
];

// Helper to get image based on keywords
const getImage = (prod) => {
    const k = prod.keywords.toLowerCase() + " " + prod.name.toLowerCase();
    if (k.includes("book") || k.includes("notebook")) return "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600";
    if (k.includes("pen") && !k.includes("pencil")) return "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=600";
    if (k.includes("pencil") || k.includes("crayon") || k.includes("color")) return "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=600";
    if (k.includes("eraser")) return "https://images.unsplash.com/photo-1532452136067-d86b96628fb6?auto=format&fit=crop&w=600";
    if (k.includes("water bottle")) return "https://images.unsplash.com/photo-1602143407151-0111419200aa?auto=format&fit=crop&w=600";
    if (k.includes("ruler")) return "https://images.unsplash.com/photo-1582298538104-fe2e74c2ed54?auto=format&fit=crop&w=600";
    return "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600"; // Generic Stationery
};

try {
    const wb = XLSX.readFile(excelPath);
    const ws = wb.Sheets["Products"];
    let data = XLSX.utils.sheet_to_json(ws);

    // Find Max ID
    const maxId = data.reduce((max, p) => (p.id > max ? p.id : max), 0);

    // Prepare new rows
    const rowsToAdd = newProducts.map((p, idx) => ({
        id: maxId + idx + 1,
        sku: p.sku,
        name: p.name,
        category: "Stationery",
        price: p.price,
        image: getImage(p),
        description: p.description,
        inStock: true,
        trending: false,
        discount: 0,
        keywords: p.keywords
    }));

    // Combine
    const updatedData = [...data, ...rowsToAdd];

    // Write back
    const newWs = XLSX.utils.json_to_sheet(updatedData);
    wb.Sheets["Products"] = newWs;
    XLSX.writeFile(wb, excelPath);
    console.log(`Successfully added ${rowsToAdd.length} products to ${excelPath}`);

} catch (e) {
    console.error("Error updating Excel:", e);
}
