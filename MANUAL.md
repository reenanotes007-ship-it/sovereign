# SOVRÉIGNE manual

## 1. Install
You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

## 2. Create the Supabase project
1. Create a project at supabase.com.
2. Open **SQL Editor**. Paste all of `supabase/01_master_schema.sql` and run it.
3. Then paste all of `supabase/02_admin_schema.sql` and run it.

4. Then run `supabase/03_orders_inventory.sql`.

Run them in that order. All can be run again safely. Starting content is inserted only into empty tables, so re-running never overwrites your edits. They create the tables, security rules, the public `media` storage bucket and the sample content. You do not create the bucket by hand.

## 3. Environment variables
Copy `.env.example` to `.env.local` and fill in exactly two values from **Project Settings > API Keys** and the project's **Connect** dialog:

```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

Use the publishable key only. Never add a secret or service-role key; the project does not use one. A key that does not start with `sb_publishable_` is ignored. Restart the server after editing this file.

## 4. Create your administrator
1. In Supabase: **Authentication > Users > Add user > Create new user**. Enter your email and a strong password, and confirm the email.
2. Turn off public sign-ups under **Authentication > Sign In / Providers**.
3. In the SQL Editor, with your email:

```sql
insert into public.admin_profiles (user_id, email, role)
select id, email, 'owner' from auth.users where email = 'you@example.com'
on conflict (user_id) do update set role = 'owner';
```

4. Sign in at `/auth/login`. The panel is at `/admin`.

Add further staff the same way with role `editor`. Owners can also manage administrators and email credentials; editors cannot.

## 5. Managing content
| Admin section | What it controls |
| --- | --- |
| Homepage cards | The two cards on the home screen |
| Boarding captions | Text during boarding |
| Journey scenes | The scene shown after boarding (add more if you wish) |
| Story questions | The numbered gift finder |
| Museum, archive & contact | Headings and text on those screens |
| Jewellery | Name, price, story, details, photo, tags, mark as sold |
| Pages | About, Privacy Policy and any custom page (Markdown) |
| Navigation & social | Header, footer and social links |
| Enquiries | Messages from the contact form |
| Orders | Order requests: confirm, complete or cancel |
| Media library | Uploads |
| Branding & settings | Name, logo, favicon, colours, fonts, images, audio, contact, floating button, SEO, all interface wording |
| Preview drafts | Shows content including unpublished items |

- Add, edit, delete and reorder from each list. Untick **Published** to hide an item.
- A custom page appears at `/your-slug`. Add it under **Navigation** to link to it.
- Text fields accept plain text or Markdown. HTML is not rendered.
- Saving publishes straight away. Changes made directly in Supabase appear within about 30 seconds.
- **Sold pieces:** press **Mark as sold**. The piece moves to "Treasures That Found Their Forever Home". Confirming an order under **Orders** does this for you; cancelling a confirmed order releases the piece.
- **Stock history** is in the `inventory_movements` table (Supabase Table Editor).
- **Orders:** visitors send a request from the bag, which is saved before WhatsApp or email opens. Limits: 10 a minute in total, 3 unanswered per contact. Privacy Policy wording should mention that names and contacts are stored.
- **Prices are samples I made up.** Replace them all before launch.
- **Read every product name, story and description** against the real piece. They describe only what is visible in the photographs and make no claim about materials.

### The gift finder
Each question is one item under **Story questions**, shown in list order. Layout is `list` (stacked choices) or `carousel` (one at a time with Confirm). Write one choice per line:

```
For her => her
A grand celebration => celebration,royal
```

The words after `=>` are matched against each jewellery item's **Gift finder tags**. Up to three available pieces with the most matches are shown.

## 6. Media
- Upload PNG, JPG, SVG, WebP, GIF, ICO, MP3, WAV or M4A, up to 10 MB each.
- To swap a picture, upload a new one in the item's image field, or use **Replace** in the Media library (browsers may show the old one for a short while).
- The PNG to SVG option traces the image. It suits flat icons and logos, not photographs.
- Five product photos were cut from your collection sheets and are low resolution: Winter Sovereign, Royal Constellation, First Snow, Pearl Reverie and Solstice Bracelet. Replace them with full-size photos.

## 7. Sound
Sound is off until the visitor turns it on. The built-in music, whistle and steam are generated in the browser. To use licensed recordings, upload them and set them under **Branding & settings > Audio**.

## 8. WhatsApp
Under **Branding & settings > Contact**, set method to `whatsapp` and the number in international form without `+` or spaces (`923161870341`). The site opens WhatsApp with the message already written, and the customer presses send. This is click-to-chat, not the WhatsApp Business API, so no token is needed. No payment is taken and no order is confirmed automatically.

## 9. Email
Set the contact method to `email` and fill in the public email address. Order buttons then open the customer's email app.

To also receive contact-form messages by email:
1. Create an account at resend.com, verify your sending domain and create an API key.
2. In Supabase, check **Database > Extensions > pg_net** is enabled.
3. As an owner, open **Branding & settings** and save the key, sender address and recipient under email credentials.

The key is kept in a private database schema and is never sent back to the browser. Enquiries are always saved under **Enquiries**, whether or not email works. This email route has not been tested against a live account, so send yourself a test message.

The contact form accepts at most 10 messages a minute in total. Add a CAPTCHA if you attract spam.

## 10. Deploy
1. Push the folder to a Git repository and import it into Vercel (or any Node host using `npm run build` and `npm start`).
2. Add the two environment variables.
3. In **Branding & settings > SEO**, set **Site URL** to your real address. It drives canonical links, the sitemap and `robots.txt`.

## 11. Before launch
- Sign in, edit one item, upload one image and confirm both appear on the site.
- Submit the contact form and check it arrives under Enquiries.
- Replace prices, photos and the Privacy Policy wording with your own.
- Test the sound and the journey on your own phone.
