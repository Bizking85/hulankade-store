# How to Add Local Product Images

Follow these simple steps to add your own product images to the website.

## 1. Where to Save Images
Go to the **`public/images/products`** folder in your project. This is where all your product images should live.

1. Open the project folder.
2. Navigate to `public` -> `images` -> `products`.
3. Paste your image files here (JPG or PNG files are best).

## 2. Naming Your Images
To keep things organized, it is highly recommended to name your images using the **SKU** or the **Product Name**.
*   **Good:** `PF0013301.jpg`, `atlas-blue-pen.png`
*   **Bad:** `IMG_2024.jpg`, `photo1.jpg`

## 3. Linking Images in Excel
Now you need to tell the website which image belongs to which product.

1. Open **`products.xlsx`**.
2. Find the product you want to update.
3. In the **`image`** column, instead of a web link (`https://...`), type the path to your local image like this:
    
    ```text
    /images/products/YOUR_IMAGE_NAME.jpg
    ```

    **Examples:**
    *   If your file is named `book.jpg`, type: `/images/products/book.jpg`
    *   If your file is named `PF0013301.png`, type: `/images/products/PF0013301.png`

4. **Save** the Excel file.

## 4. Update the Website
After saving the Excel file, run the **`Update Site Data.bat`** script (double-click it) to apply the changes to the website.

---

## 5. Hosting / Live Website Information

When your website is **hosted on the internet** (e.g., using Netlify, Vercel, or GitHub Pages), the process is slightly different because you can't just copy files to a folder on your computer.

### If you are using GitHub + Netlify/Vercel (Recommended)
1.  **Add Images Locally:** Follow the steps above (put images in `public/images/products`).
2.  **Update Excel:** Update your `products.xlsx` and run `Update Site Data.bat` locally.
3.  **Push Changes:** When you push your code to GitHub, the new images will automatically be uploaded to the hosting provider.
4.  **Redeploy:** Your hosting provider will detect the changes and update the live site automatically.

### If you are using cPanel / File Manager Hosting
1.  **Upload Images:** specialized "File Manager" in your hosting control panel. Navigate to `public_html/images/products` and upload your new images there.
2.  **Update Data:** You will need to build the project locally (`npm run build`) and upload the updated files, OR simpler yet, just ensure the `dist` folder is fully uploaded whenever you make changes.

**Key Rule:** The path `/images/products/filename.jpg` works for **BOTH** local and hosted versions. You do not need to change the link in Excel when you go live. Just ensure the actual image file exists in the right folder on the server.
