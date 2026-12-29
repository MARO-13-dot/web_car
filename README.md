# معرض عربياتك — car showroom site

An Arabic-language car showroom site: browse the cars, open a car's details, and place an order that the backend records.

- Static front end (`index.html`, `products.html`, `about.html`, `contact.html`, `style.css`, `script.js`). The product list is fetched from the API instead of being hard-coded in the page.
- Flask backend (`app.py`): serves the pages, `GET /products` returns `products.json`, `POST /order` checks the name, email and car and appends the order to `db.json`.
- No database: the JSON files are the store.

## Run it

```bash
pip install flask
python app.py
```

Then open http://127.0.0.1:5000 from the repository root. Orders are appended to `db.json`.

## Layout

```
app.py           Flask app: page serving, /products, /order
index.html       landing page
products.html    car list, rendered from /products
about.html       about the showroom
contact.html     contact page
style.css        styling for all pages
script.js        fetches products, submits orders
products.json    the car inventory
db.json          recorded orders
images/          car photos
```
