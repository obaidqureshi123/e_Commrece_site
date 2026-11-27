# Style Clothes - Setup Guide

## 1. Run the website
1. Install Node.js 18 or newer from https://nodejs.org
2. Open a terminal inside this folder and run:
   - `npm install`
   - `npm run dev`
3. The store opens at http://localhost:5173 with 6 demo products (Men, Women, Kids).

## 2. Manage products from Google Sheets
1. Create a Google Sheet and rename the first tab to **Products**.
2. Put these exact headers in row 1:
   `Product ID | Product Name | Product Category | Amount | Description | Image | Status`
3. Add your products. Category: Men, Women or Kids. Status: `Active` or `InActive`.
   Only `Active` products are shown. Google Drive share links work in the Image column
   (set sharing to "Anyone with the link").
4. Go to **File > Share > Publish to web**.
5. Choose the **Products** tab and the format **Comma-separated values (.csv)**, then click **Publish**.
6. Copy the link and paste it into `src/config.js` as `GOOGLE_SHEET_CSV_URL`.

## 3. Save orders into the "Orders" tab
1. In the same Google Sheet open **Extensions > Apps Script**.
2. Delete the default code and paste the code from `apps-script.gs`. Click **Save**.
3. Click **Deploy > New deployment**, choose the gear icon and select **Web app**.
4. Set **Execute as: Me** and **Who has access: Anyone**. Click **Deploy** and allow the permissions.
5. Copy the **Web app URL** and paste it into `src/config.js` as `ORDERS_SCRIPT_URL`.
6. If you edit the script later, use **Deploy > Manage deployments > Edit > New version**.

The "Orders" tab is created automatically on the first order.

## 4. Build for hosting
Run `npm run build`. Upload the generated `dist` folder to Netlify, Vercel or any static host.
