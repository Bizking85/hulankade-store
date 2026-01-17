const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const excelPath = path.join(__dirname, '..', 'products.xlsx');
const jsPath = path.join(__dirname, '..', 'src', 'data', 'products.js');

// Current Data to Seed if Excel doesn't exist
const initialData = [
    {
        id: 1,
        sku: "MCH-001",
        name: "ProCut 858 A3 Paper Cutter",
        category: "Binding Machines",
        price: 45000,
        image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600",
        description: "Heavy duty A3 paper cutter for professional use. Precision steel blade with safety guard and adjustable backstop.",
        inStock: true,
        trending: true,
        discount: 0,
        keywords: "cutter,paper trimmer,guillotine,a3 cutter"
    },
    {
        id: 2,
        sku: "MCH-002",
        name: "T318 Iron Binding Machine",
        category: "Binding Machines",
        price: 28500,
        image: "https://images.unsplash.com/photo-1616628188894-6bf3b7e7a77e?auto=format&fit=crop&w=600",
        description: "Robust iron base manual binding machine compatible with all standard plastic combs. Ideal for office documents.",
        inStock: true,
        trending: false,
        discount: 0,
        keywords: "binding,comb binding,iron base,office machine"
    },
    {
        id: 9,
        sku: "MCH-003",
        name: "Electric Comb Binder E-200",
        category: "Binding Machines",
        price: 65000,
        image: "https://images.unsplash.com/photo-1510137600163-2729bc699b8b?auto=format&fit=crop&w=600",
        description: "High-speed electric punching and binding machine for high volume production.",
        inStock: true,
        trending: false,
        discount: 0,
        keywords: "electric binder,comb binder,punching machine"
    },
    {
        id: 3,
        sku: "LAM-001",
        name: "Laminating Machine 320 (A3)",
        category: "Laminating",
        price: 18000,
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600",
        description: "Professional A3/A4 laminator with adjustable temperature control for hot and cold lamination.",
        inStock: true,
        trending: true,
        discount: 0,
        keywords: "laminator,a3 laminator,photo laminator,hot cold"
    },
    {
        id: 10,
        sku: "LAM-ACC-01",
        name: "Laminating Pouches A4 (100pcs)",
        category: "Laminating",
        price: 2200,
        image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600",
        description: "Premium quality 125 micron laminating pouches. Crystal clear finish.",
        inStock: true,
        trending: false,
        discount: 0,
        keywords: "pouches,laminating sheets,a4 pouches,film"
    },
    {
        id: 4,
        sku: "PAP-001",
        name: "Double A4 Copy Paper (80gsm)",
        category: "Papers",
        price: 1250,
        image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600",
        description: "High quality white paper for printing, photocopying and writing. 500 sheets per ream.",
        inStock: true,
        trending: true,
        discount: 0,
        keywords: "paper,a4 paper,copy paper,printing paper,double a"
    },
    {
        id: 11,
        sku: "PAP-002",
        name: "Color Board A4 (Mixed 100pk)",
        category: "Papers",
        price: 1800,
        image: "https://images.unsplash.com/photo-1529973625058-a6654313d8e5?auto=format&fit=crop&w=600",
        description: "Vibrant assorted colored bristol boards for crafts and projects.",
        inStock: true,
        trending: false,
        discount: 0,
        keywords: "color paper,board,craft paper,bristol"
    },
    {
        id: 5,
        sku: "BND-001",
        name: "Spiral Binding Coils 06mm (100pcs)",
        category: "Binding Supplies",
        price: 850,
        image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=600",
        description: "Black spiral coils, 6mm diameter. Suitable for up to 30 sheets.",
        inStock: true,
        trending: false,
        discount: 0,
        keywords: "coils,spiral,binding spines,plastic coil"
    },
    {
        id: 12,
        sku: "BND-002",
        name: "Binding Covers A4 Clear (100pcs)",
        category: "Binding Supplies",
        price: 1500,
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600",
        description: "Transparent PVC covers for document presentation.",
        inStock: true,
        trending: false,
        discount: 0,
        keywords: "covers,pvc cover,transparent cover,binding cover"
    },
    {
        id: 6,
        sku: "STA-001",
        name: "Parker Vector Rollerball Pen",
        category: "Stationery",
        price: 3500,
        image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=600",
        description: "Elegant writing instrument for professionals with blue ink.",
        inStock: true,
        trending: true,
        discount: 0,
        keywords: "pen,parker,rollerball,luxury pen"
    },
    {
        id: 7,
        sku: "STA-002",
        name: "Metal Mesh Desk Organizer",
        category: "Stationery",
        price: 2200,
        image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600",
        description: "Sturdy metal mesh organizer with multiple compartments for pens, notes, and clips.",
        inStock: false,
        trending: false,
        discount: 0,
        keywords: "organizer,desk tidy,mesh,pen holder"
    },
    {
        id: 13,
        sku: "STA-003",
        name: "Stapler Heavy Duty #24/6",
        category: "Stationery",
        price: 1200,
        image: "https://images.unsplash.com/photo-1616628188894-6bf3b7e7a77e?auto=format&fit=crop&w=600",
        description: "Robust metal stapler for office use.",
        inStock: true,
        trending: false,
        discount: 0,
        keywords: "stapler,office stapler,heavy duty"
    },
    {
        id: 8,
        sku: "FIL-001",
        name: "Lever Arch File Box (A4)",
        category: "File Items",
        price: 450,
        image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600",
        description: "Durable box file with clip for secure document storage.",
        inStock: true,
        trending: true,
        discount: 0,
        keywords: "file,box file,lever arch,document storage"
    },
    {
        id: 14,
        sku: "FIL-002",
        name: "Display Book (20 Pockets)",
        category: "File Items",
        price: 350,
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600",
        description: "Soft cover display book for certificates and reports.",
        inStock: true,
        trending: false,
        discount: 0,
        keywords: "display book,clear book,folder,certificate holder"
    }
];

if (!fs.existsSync(excelPath)) {
    // Generate Excel from Seed Data
    console.log("Generating products.xlsx...");
    const ws = XLSX.utils.json_to_sheet(initialData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Products");
    XLSX.writeFile(wb, excelPath);
    console.log("SUCCESS: Created products.xlsx in project root.");
} else {
    // Read Excel and Update JS
    console.log("Reading products.xlsx...");
    const wb = XLSX.readFile(excelPath);
    const ws = wb.Sheets["Products"];
    const data = XLSX.utils.sheet_to_json(ws);

    // Extract dynamic categories
    const categoriesSet = new Set(data.map(p => p.category).filter(c => c));
    const allCategories = ["All", ...Array.from(categoriesSet)];

    // Convert booleans from Excel (often parsed as 1/0 or strings)
    const processedData = data.map(p => ({
        ...p,
        inStock: String(p.inStock).toLowerCase() === 'true' || p.inStock === true || p.inStock === 1,
        trending: String(p.trending).toLowerCase() === 'true' || p.trending === true || p.trending === 1,
        discount: p.discount || 0,
        keywords: p.keywords || ""
    }));

    const fileContent = `export const products = ${JSON.stringify(processedData, null, 4)};\n\nexport const allCategories = ${JSON.stringify(allCategories, null, 4)};\n`;

    fs.writeFileSync(jsPath, fileContent);
    console.log(`SUCCESS: Updated src/data/products.js with ${processedData.length} products.`);
}
