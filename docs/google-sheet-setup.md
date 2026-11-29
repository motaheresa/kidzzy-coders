# Saving subscription requests to Google Sheets

The forms post to `/api/subscriptions`. The route validates the data and forwards it to a
small Google Apps Script web app, which appends a row to the right tab of a Google Sheet.

## 1. The sheet

Create a Google Sheet with two tabs named exactly:

- `Parents`, header row: `submittedAt | parentName | phone | childAge | preferredTime | source | fbclid | page`
- `Instructors`, header row: `submittedAt | fullName | phone | email | tracks | experience | cvUrl | rateAccepted | sampleType | videoUrl | about | source`

The script writes values by these header names, so the column order is up to you.

## 2. The script

In the sheet: **Extensions → Apps Script**, replace the code with:

```js
// The secret is not in the code: it lives in Project Settings → Script properties → WEBHOOK_SECRET.
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");
    if (!secret || body.secret !== secret) return json({ ok: false, error: "unauthorized" });
    if (body.sheet !== "Parents" && body.sheet !== "Instructors") return json({ ok: false, error: "bad sheet" });

    const sheet = SpreadsheetApp.getActive().getSheetByName(body.sheet);
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      sheet.appendRow(headers.map((h) => (h in body.values ? body.values[h] : "")));
    } finally {
      lock.releaseLock();
    }
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
```

Then **Project Settings → Script properties → Add**: name `WEBHOOK_SECRET`, value a long random string.

## 3. Deploy

**Deploy → New deployment → Web app**: *Execute as: Me*, *Who has access: Anyone*.
Copy the web app URL.

## 4. Environment variables (Vercel → Project → Settings → Environment Variables)

| Name | Value |
| --- | --- |
| `SUBSCRIPTIONS_WEBHOOK_URL` | the web app URL |
| `SUBSCRIPTIONS_WEBHOOK_SECRET` | the same string as the `WEBHOOK_SECRET` script property |
| `NEXT_PUBLIC_SITE_URL` | the site's final URL, e.g. `https://kidzzycoders.com` |

Redeploy after adding them. Until they are set, the forms answer with an error message
and the route logs `SUBSCRIPTIONS_WEBHOOK_URL / SECRET are not set`.

## Moving to the academy database later

`src/features/subscriptions/server/sheetSink.ts` is the only file that knows about the sheet.
Write another sink with the same signature (for example a call to a `POST /public/leads`
endpoint in kidzzy-admin, writing to its own table) and use it in the route.
