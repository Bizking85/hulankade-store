# Hulankade Dual Language Version Guide

This version of the website supports both English (EN) and Sinhala (SI).

## How to Run
1. Double-click the `Start Dual Lang Site.bat` file in the main folder.
2. The site will open in your browser.
3. Use the **Language Switcher (EN/SI)** in the navigation bar to toggle languages.

## Folder Structure
The dual-language project is located in `Hulankade_Dual_Lang/`.
- **`src/context/LanguageContext.jsx`**: Manages the active language.
- **`src/data/translations.js`**: Contains the dictionary of all translated texts.
- **`src/components/*` & `src/pages/*`**: Updated to use the translation system.

## How to Add New Translations
To translate more text (e.g., new features or changing existing text):
1. Open `Hulankade_Dual_Lang/src/data/translations.js`.
2. Add a new key to the `en` object:
   ```javascript
   en: {
       ...
       new_key: "Hello World",
   }
   ```
3. Add the same key to the `si` object with the translation:
   ```javascript
   si: {
       ...
       new_key: "ආයුබෝවන්",
   }
   ```
4. Use the key in your React components:
   ```javascript
   import { useLanguage } from '../context/LanguageContext';
   
   const MyComponent = () => {
       const { t } = useLanguage();
       return <div>{t('new_key')}</div>;
   }
   ```

## Translating Product Data
Currently, product names and descriptions are pulled from `products.js` (which comes from Excel) and are in English.
To support dual-language products:
1. Update your Excel file to include columns like `Name_SI` and `Description_SI`.
2. Update the `scripts/sync-excel.cjs` to read these new columns.
3. Update `ProductCard.jsx` and `ProductDetails.jsx` to show the correct field based on the selected language (`language === 'si' ? product.name_si : product.name`).

## Troubleshooting
- **`npm install` errors**: If the batch file fails, ensure you have Node.js installed. If PowerShell gives rights errors, the batch file is designed to use standard CMD to bypass some restrictions.
