# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: app.spec.ts >> Flipkart Chrome search and Duroflex product flow
- Location: tests\app.spec.ts:3:5

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected pattern: /Flipkart/i
Received string:  "Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!"
Timeout: 15000ms

Call log:
  - Expect "toHaveTitle" with timeout 15000ms
    29 × locator resolved to <html lang="en-IN" class="useInterFont en-fonts-loaded">…</html>
       - unexpected value "Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!"

```

```yaml
- img "Image"
- img "Image"
- link "Image Image":
  - /url: /flights-travel-uhp-at-store?marketplace=FKT
  - img "Image"
  - img "Image"
- img
- text: Location not set Select delivery location
- img
- banner:
  - button "Search for Products, Brands and More":
    - img "Search Icon"
  - textbox "Search for Products, Brands and More"
  - link "Login":
    - /url: /account/login?ret=/
    - img "Login"
    - text: Login
  - img "Chevron"
  - link "More":
    - /url: "#"
  - img "Chevron"
  - link "Cart Cart":
    - /url: /viewcart?marketplace=FLIPKART
    - img "Cart"
    - text: Cart
- link "For You":
  - /url: https://www.flipkart.com/
  - img
  - text: For You
- link "Fashion":
  - /url: /ss-26-base-inline-at-store
  - img
  - text: Fashion
- link "Mobiles":
  - /url: /mobile-phones-store
  - img
  - text: Mobiles
- link "Electronics":
  - /url: /new-elec-clp-march-at-store
  - img
  - text: Electronics
- link "Beauty":
  - /url: /bpc-bau-new-inline-at-store
  - img
  - text: Beauty
- link "Home":
  - /url: /home-kitchen-25-at-store
  - img
  - text: Home
- link "Appliances":
  - /url: /tv-and-appliances-inline-ab-at-store
  - img
  - text: Appliances
- link "Toys, baby..":
  - /url: /toysbc-new26-inline-at-store
  - img
  - text: Toys, baby..
- link "Food & Health":
  - /url: /fnhc-2025-new-at-store
  - img
  - text: Food & Health
- link "Auto Accessories":
  - /url: /aa-2025-new-at-store
  - img
  - text: Auto Accessories
- link "Sports & Fitness":
  - /url: /sf-inline-2025-at-store
  - img
  - text: Sports & Fitness
- link "Furniture":
  - /url: /india-ka-furniture-studio-inlines-at-store
  - img
  - text: Furniture
- link "Books & Media":
  - /url: /booksmedia-2025-at-store
  - img
  - text: Books & Media
- link "2 Wheelers":
  - /url: /twowheelers-at-store
  - img
  - text: 2 Wheelers
- link "Image":
  - /url: /beauty-and-grooming/makeup/pr?sid=g9b%2Cffi&param=767576&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiSUFEIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fX19fQ%3D%3D&nnc=AXX05PQF0BPY_IAD&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /product/p/item?pid=MOBHQDFAP3AAZUFG&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=FWZX0Z0L5LFR_AD&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /home-improvement/home-utilities-and-organizers/~cs-ktqvatl5nb/pr?sid=h1m%2Ciee&collection-tab-name=Monsoon+Essentials&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiSUFEIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fX19fQ%3D%3D&nnc=B9GBARVVLEQ6_IAD&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /boltt-smartphone-coming-soon-ads-at-store?ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=8L155CVVP9Q4_AD&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /rakhi-clp-store?param=7638763232&pageUID=1787549432675&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiSUFEIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fX19fQ%3D%3D&nnc=0RHDH51KQ346_IAD&BU=Mixed
  - img "Image"
- link "Image":
  - /url: http://flipkart.com/osp/~cs-fyfcrzv19b/pr?sid=osp&collection-tab-name=Campus_Men_Lifestyle&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=Z0XNR9JXRWTF_AD&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /poco-x7-pro-5g-yellow-256-gb/p/itm0a066ed95064a?pid=MOBHPCYNKZKMMGKU&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=0V3P29O23XQ5_AD&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /realme-p4s-5g-coming-soon-ads-store?ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=R2ICMQWKB93C_AD&BU=Mixed
  - img "Image"
- img "Image"
- text: On everybody's list
- link "Image Grab Now! Min.70% Off":
  - /url: /clothing-and-accessories/innerwear-and-swimwear/pr?sid=clo%2Cqfl&p%5B%5D=facets.brand%255B%255D%3DBodyCare&p%5B%5D=facets.ideal_for%255B%255D%3DWomen&param=4521&hpid=PgY-mLJwMWoq4YbxCpgk-qp7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJNaW4uNzAlIE9mZiJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX0sImhlcm9QaWQiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiaGVyb1BpZCIsImluZmVyZW5jZVR5cGUiOiJQSUQiLCJ2YWx1ZSI6IkJSQUZWOUZUSEJWOThTWUYiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19LCJ0aXRsZSI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ0aXRsZSIsImluZmVyZW5jZVR5cGUiOiJUSVRMRSIsInZhbHVlcyI6WyJCb2R5IGNhcmUiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19&BU=Mixed
  - img "Image"
  - text: Grab Now! Min.70% Off
- link "Image Deal of the Day From ₹99":
  - /url: /watches/wrist-watches/pr?sid=r18%2Cf13&p%5B%5D=facets.price_range.from%3D99&p%5B%5D=facets.price_range.to%3DMax&p%5B%5D=facets.brand%255B%255D%3DShocknshop&p%5B%5D=facets.brand%255B%255D%3DCurren&p%5B%5D=facets.brand%255B%255D%3DWristy&p%5B%5D=facets.brand%255B%255D%3DFOGG&p%5B%5D=facets.brand%255B%255D%3DCHARLIEKEEN&p%5B%5D=facets.brand%255B%255D%3DLOUIS%2BDEVIN&p%5B%5D=facets.brand%255B%255D%3Dluxurit&p%5B%5D=facets.brand%255B%255D%3DLOIS%2BCARON&p%5B%5D=facets.brand%255B%255D%3DANALOGUE&p%5B%5D=facets.brand%255B%255D%3DRUSTET&p%5B%5D=facets.brand%255B%255D%3DAcnos&p%5B%5D=facets.brand%255B%255D%3DIIK%2BCollection&p%5B%5D=facets.brand%255B%255D%3DIIK%2BCollections&p%5B%5D=facets.brand%255B%255D%3DPROVOGUE&p%5B%5D=facets.brand%255B%255D%3DMATRIX&p%5B%5D=facets.brand%255B%255D%3DTime%2BMatrix&p%5B%5D=facets.brand%255B%255D%3DKILLER&p%5B%5D=facets.brand%255B%255D%3DPIRASO&p%5B%5D=facets.brand%255B%255D%3DEDDY%2BHAGER&p%5B%5D=facets.brand%255B%255D%3DLIMESTONE&p%5B%5D=facets.brand%255B%255D%3DLORENZ&p%5B%5D=facets.brand%255B%255D%3DSKMEI&p%5B%5D=facets.brand%255B%255D%3DTIMEWEAR&p%5B%5D=facets.brand%255B%255D%3DCasado&p%5B%5D=facets.brand%255B%255D%3DMETRONAUT&p%5B%5D=facets.brand%255B%255D%3DM7%2BBy%2BMetronaut&p%5B%5D=facets.brand%255B%255D%3DABREXO&p%5B%5D=facets.brand%255B%255D%3DSeptem&p%5B%5D=facets.brand%255B%255D%3DNAVlFORCE&p%5B%5D=facets.brand%255B%255D%3DNAVIFORCE&p%5B%5D=facets.brand%255B%255D%3DOVERFLY&p%5B%5D=facets.brand%255B%255D%3DNIBOSI&p%5B%5D=facets.brand%255B%255D%3DV2A&p%5B%5D=facets.brand%255B%255D%3DAlix&p%5B%5D=facets.brand%255B%255D%3DKitcone&p%5B%5D=facets.brand%255B%255D%3DLongbo&p%5B%5D=facets.brand%255B%255D%3DBruno%2BMilano&p%5B%5D=facets.brand%255B%255D%3DBENYAR&p%5B%5D=facets.brand%255B%255D%3DSylvi&p%5B%5D=facets.brand%255B%255D%3DBenling&p%5B%5D=facets.brand%255B%255D%3DOLEVS&p%5B%5D=facets.brand%255B%255D%3DYHMEI&param=768787&hpid=_LEB_oDVnnx6rheeL0HHXap7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJGcm9tIOKCuTk5Il0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fSwiaGVyb1BpZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJoZXJvUGlkIiwiaW5mZXJlbmNlVHlwZSI6IlBJRCIsInZhbHVlIjoiV0FUSENORk1XVEZXQlFERiIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sInRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIldhdGNoZXMiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19&BU=Mixed
  - img "Image"
  - text: Deal of the Day From ₹99
- link "Image Milton, Cello & more From ₹129":
  - /url: /kitchen-cookware-serveware/water-bottles-flasks/pr?sid=upp%2C3t7&marketplace=FLIPKART&sort=popularity&p%5B%5D=facets.price_range.from%3D129&p%5B%5D=facets.price_range.to%3DMax&hpid=uBvWEo4NUmh0PT8_4P0PDap7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJGcm9tIOKCuTEyOSJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX0sImhlcm9QaWQiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiaGVyb1BpZCIsImluZmVyZW5jZVR5cGUiOiJQSUQiLCJ2YWx1ZSI6IkJPVEZGRzZLVUdNWUZTWkciLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19LCJ0aXRsZSI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ0aXRsZSIsImluZmVyZW5jZVR5cGUiOiJUSVRMRSIsInZhbHVlcyI6WyJXYXRlciBCb3R0bGVzIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D&BU=Mixed
  - img "Image"
  - text: Milton, Cello & more From ₹129
- link "Image Grab Big Discounts! Min.40% Off":
  - /url: /toys/toy-vehicles/remote-control-toys/pr?sid=tng%2C56a%2Cfq8&marketplace=FLIPKART&p%5B%5D=facets.fulfilled_by%255B%255D%3DF-Assured&param=34321&hpid=dhu6f4UuhDpxpgtffs327qp7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJNaW4uNDAlIE9mZiJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX0sImhlcm9QaWQiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiaGVyb1BpZCIsImluZmVyZW5jZVR5cGUiOiJQSUQiLCJ2YWx1ZSI6IlJDVEhHV1A0NEZIUEg0MlUiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19LCJ0aXRsZSI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ0aXRsZSIsImluZmVyZW5jZVR5cGUiOiJUSVRMRSIsInZhbHVlcyI6WyJSZW1vdGUgY29udHJvbCB0b3lzIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D&BU=Mixed
  - img "Image"
  - text: Grab Big Discounts! Min.40% Off
- link "Image":
  - /url: /flights-travel-uhp-at-store?param=Flights-Bookings-dontmiss&BU=Mixed
  - img "Image"
- img "Image"
- text: Rakshabandhan Specials
- link:
  - /url: /offers-list/rakshabandhan-specials?screen=dynamic&pk=contentTags%3DGCD_THEME_5~marketplace%3DFLIPKART~widgetType%3DdealCardV3~contentType%3DpersonalisedRecommendation%2FC5&marketplace=FLIPKART&BU=Mixed
  - img
- link "Image Women's Sarees Special offer":
  - /url: https://www.flipkart.com/all/~cs-3bd49a8c44c9ba23a9d223ecf7511e45/pr?sid=clo,8on,zpd,9og&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
  - img "Image"
  - text: Women's Sarees Special offer
- link "Image Perfume Special offer":
  - /url: https://www.flipkart.com/all/~cs-7177d3e170479ca2bb5add87d738816d/pr?sid=g9b,0yh,jhz&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
  - img "Image"
  - text: Perfume Special offer
- link "Image Cycles Min. 50% Off":
  - /url: https://www.flipkart.com/all/~cs-a6505961e9e0241d93d1f088c18ff578/pr?sid=abc,ulv,ixt&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
  - img "Image"
  - text: Cycles Min. 50% Off
- link "Image Women's Ethnic Sets Big Savings":
  - /url: https://www.flipkart.com/all/~cs-738ee6780615d66d40dc8de770918f01/pr?sid=clo,cfv,itg,tys&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
  - img "Image"
  - text: Women's Ethnic Sets Big Savings
- img "Image"
- text: Top Value Deals
- link "Image":
  - /url: /product/p/item?pid=ACCHEJU9HUGDYMVG&experience=hv&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /beauty-and-grooming/bath-shower/~cs-e9a3clq8g6/pr?sid=g9b%2C5nz&p%5B%5D=facets.discount_range_v1%255B%255D%3D50%2525%2Bor%2Bmore&sort=recency_desc&experience=hv&pageUID=1784559239890&PARAM=65434&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /product/p/itme?pid=VCLHETDFRS8AEXZG&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /product/p/itme?pid=MIXHMJSXXUAVFTVB&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /product/p/item?pid=SMWH2EHFNQMJHPHC&experience=hv&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /product/p/item?pid=WLMHKFYGVYZ6YVVA&PARAM=0986&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /product/p/itme?pid=SWME9QYTKUHGWNKC&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /product/p/item?pid=ACCHGHKEFHMQ4UJM&experience=hv&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /product/p/itme?pid=MIXHFSU35RGZDVGZ&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /furniture/~cs-fuov8dfuh4/pr?sid=wwe&collection-tab-name=Home%20temple&param=78932&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /clothing-and-accessories/~cs-9tulnfum6m/pr?sid=clo&collection-tab-name=Jeans&param=347634764&offer=vl:05a8940617&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /product/p/item?pid=TLPHCUY2FFYUS9DU&PARAM=0975&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /womens-footwear/~cs-zlekoytij2/pr?sid=osp%2Ciko&collection-tab-name=Footwear-womensandal&p%5B%5D=facets.price_range.from%3DMin&p%5B%5D=facets.price_range.to%3D499&offer=vl:05a8940617&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /product/p/itme?pid=AFRHMW8ZXY5DAG8M&BU=Mixed
  - img "Image"
- button:
  - img
- text: Brands in Spotlight
- link "Image":
  - /url: /triggr-kraken-x4-13mm-drivers-40ms-latency-enc-60h-battery-rubber-finish-v5-4-bluetooth-gaming/p/itm11fd34f2ddfb6?pid=ACCHMDBFYVT7NDNP&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=SMMA7YNJ5TOV_AD&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /audio-video/~cs-a9lsvv7bih/pr?sid=0pm&collection-tab-name=Mivi&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=G1WCCZIBT2II_AD&BU=Mixed
  - img "Image"
- link "Image":
  - /url: /triggr-kraken-x4-13mm-drivers-40ms-latency-enc-60h-battery-rubber-finish-v5-4-bluetooth-gaming/p/itm11fd34f2ddfb6?pid=ACCH8Z35ZAJSR9CU&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=ZWGPO1HZ3G6B_AD&BU=Mixed
  - img "Image"
- img "Image"
- text: Trending Gadgets & Appliances
- link:
  - /url: /offers-list/recommended-for-you?screen=dynamic&pk=contentTags%3DGCD_THEME_1~marketplace%3DFLIPKART~widgetType%3DdealCardV3~contentType%3DpersonalisedRecommendation%2FC5&marketplace=FLIPKART&BU=Mixed
  - img
- link "Image True Wireless Min. 50% Off":
  - /url: https://www.flipkart.com/all/~cs-6ef68bc8d283b86730515a8f2c87ff23/pr?sid=0pm,fcn,821,a7x,2si&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
  - img "Image"
  - text: True Wireless Min. 50% Off
- link "Image Smart Watches Min. 40% Off":
  - /url: https://www.flipkart.com/all/~cs-21e789349087c946d1b57cb0a6372ff1/pr?sid=ajy,buh&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
  - img "Image"
  - text: Smart Watches Min. 40% Off
- link "Image Neckband Min. 50% Off":
  - /url: https://www.flipkart.com/all/~cs-24370be17271c4e43aff0a751ba9e160/pr?sid=0pm,fcn,821,a7x,2rv&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
  - img "Image"
  - text: Neckband Min. 50% Off
- link "Image Trimmers Min. 50% Off":
  - /url: https://www.flipkart.com/all/~cs-fcd986f0a357ac4dbc7f91b70631e4b1/pr?sid=zlw,79s,by3&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
  - img "Image"
  - text: Trimmers Min. 50% Off
- img "Image"
- text: Trends you may like
- link "Image SmokeyEye":
  - /url: https://www.flipkart.com/all/~cs-b12b8f6c455145b1c8a92c2d9709cd74/pr?sid=g9b,ffi,ttr,xbe&marketplace=FLIPKART&BU=Mixed
  - img "Image"
  - text: SmokeyEye
- link "Image HighTops":
  - /url: https://www.flipkart.com/all/~cs-00e8144ae70634733ee62ecb42e605ed/pr?sid=osp,cil,e1f&marketplace=FLIPKART&BU=Mixed
  - img "Image"
  - text: HighTops
- link "Image Satin&Silk":
  - /url: https://www.flipkart.com/all/~cs-7b59963be4b2f80a4304e6c1c0a5c3a4/pr?sid=clo,ash,axc&marketplace=FLIPKART&BU=Mixed
  - img "Image"
  - text: Satin&Silk
- link "Image WideLeg":
  - /url: https://www.flipkart.com/all/~cs-3253ff82fdb37b895fdabdd7d813b79e/pr?sid=clo,vua,k58,4hp&marketplace=FLIPKART&BU=Mixed
  - img "Image"
  - text: WideLeg
- img "Image"
- text: Home Decor & Furnishing
- link:
  - /url: /offers-list/recommended-for-you?screen=dynamic&pk=contentTags%3DGCD_THEME_2~marketplace%3DFLIPKART~widgetType%3DdealCardV3~contentType%3DpersonalisedRecommendation%2FC5&marketplace=FLIPKART&BU=Mixed
  - img
- link "Image Torches Min. 50% Off":
  - /url: https://www.flipkart.com/all/~cs-e1cee6e066029cfb65c3a362ac7e9e20/pr?sid=jhg,yqn,db9&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
  - img "Image"
  - text: Torches Min. 50% Off
- link "Image Wall Clocks Min. 50% Off":
  - /url: https://www.flipkart.com/all/~cs-0082a75b990faa4b37ade0f4f850e2af/pr?sid=arb,kjw,bm1&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
  - img "Image"
  - text: Wall Clocks Min. 50% Off
- link "Image Bath Towels Min. 50% Off":
  - /url: https://www.flipkart.com/all/~cs-35092ba8bc92d3d4bd6a1a5e2686bc2b/pr?sid=jra,jk3,wtg&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
  - img "Image"
  - text: Bath Towels Min. 50% Off
- link "Image Bulbs Explore Now":
  - /url: https://www.flipkart.com/all/~cs-1b7455cf94b9d27e9ad39db484f36a53/pr?sid=jhg,yqn,feb&marketplace=FLIPKART&restrictLocale=true&BU=Mixed
  - img "Image"
  - text: Bulbs Explore Now
- link "Image For GenZ":
  - /url: /ls-gen-z-26-at-store?param=3258257&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIkZvciBHZW5aIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D&BU=Mixed
  - img "Image"
  - text: For GenZ
- link "Image Flipkart Pay":
  - /url: /flipkart-pay-at-store?ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIkZsaXBrYXJ0IFBheSJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D&BU=Mixed
  - img "Image"
  - text: Flipkart Pay
- link "Image Pinkvilla":
  - /url: http://www.flipkart.com/ultra/?url=&clientId=pinkvilla1787154766.services
  - img "Image"
  - text: Pinkvilla
- link "Image Sell Phone":
  - /url: /reset-sell-store?param=3382&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlNlbGwgUGhvbmUiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19&BU=Mixed
  - img "Image"
  - text: Sell Phone
- link "Image Gift Cards":
  - /url: /gift-card-at-store?param=7654567&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIkdpZnQgQ2FyZHMiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19&BU=Mixed
  - img "Image"
  - text: Gift Cards
- link "Image Originals":
  - /url: /flipkart-originals-large-at-store?ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIk9yaWdpbmFscyJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D&BU=Mixed
  - img "Image"
  - text: Originals
- link "Image Plus":
  - /url: /plus?param=379289&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlBsdXMiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19&BU=Mixed
  - img "Image"
  - text: Plus
- link "Image SuperCoin":
  - /url: /supercoin?param=76523&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlN1cGVyQ29pbiJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D&BU=Mixed
  - img "Image"
  - text: SuperCoin
- link "Image Next-Gen":
  - /url: /next-gen-brands-store?param=098124&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIk5leHQtR2VuIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D&BU=Mixed
  - img "Image"
  - text: Next-Gen
- text: Hang on, loading content Flipkart - Your go-to place for Online Shopping +
- contentinfo:
  - text: ABOUT
  - link "Contact Us":
    - /url: /helpcentre?otracker=footer_navlinks
  - link "About Us":
    - /url: https://corporate.flipkart.net/corporate-home
  - link "Careers":
    - /url: https://www.flipkartcareers.com/?otracker=footer_navlinks
  - link "Flipkart Stories":
    - /url: http://stories.flipkart.com/?otracker=footer_navlinks
  - link "Press":
    - /url: http://stories.flipkart.com/category/top-stories/news/
  - link "Corporate Information":
    - /url: /corporate-information
  - text: GROUP COMPANIES
  - link "Myntra":
    - /url: https://www.myntra.com/
  - link "Cleartrip":
    - /url: https://www.cleartrip.com/
  - link "Shopsy":
    - /url: https://www.shopsy.in
  - text: HELP
  - link "Payments":
    - /url: /pages/payments
  - link "Shipping":
    - /url: /pages/shipping
  - link "Cancellation & Returns":
    - /url: /helpcentre?catalog=55c9c6edb000002e002c1701&view=CATALOG
  - link "FAQ":
    - /url: /helpcentre?catalog=55c9c8e2b0000023002c1702&view=CATALOG
  - text: CONSUMER POLICY
  - link "Cancellation & Returns":
    - /url: /pages/returnpolicy?otracker=footer_navlinks
  - link "Terms Of Use":
    - /url: /pages/terms?otracker=footer_navlinks
  - link "Security":
    - /url: /pages/paymentsecurity?otracker=footer_navlinks
  - link "Privacy":
    - /url: /pages/privacypolicy?otracker=footer_navlinks
  - link "Sitemap":
    - /url: /sitemap?otracker=footer_navlinks
  - link "Grievance Redressal":
    - /url: /pages/grievance-redressal-mechanism?otracker=footer_navlinks
  - link "EPR Compliance":
    - /url: /pages/ewaste-compliance-tnc?otracker=footer_navlinks
  - link "FSSAI Food Safety Connect App":
    - /url: https://fssai.gov.in/cms/food-safety-connect.php
  - text: "Mail Us:"
  - paragraph: Flipkart Internet Private Limited,
  - paragraph: Buildings Alyssa, Begonia &
  - paragraph: Clove Embassy Tech Village,
  - paragraph: Outer Ring Road, Devarabeesanahalli Village,
  - paragraph: Bengaluru, 560103,
  - paragraph: Karnataka, India
  - text: "Social:"
  - link "Facebook":
    - /url: https://www.facebook.com/flipkart
    - img "Facebook"
  - link "Twitter":
    - /url: https://www.twitter.com/flipkart
    - img "Twitter"
  - link "YouTube":
    - /url: https://www.youtube.com/flipkart
    - img "YouTube"
  - link "Instagram":
    - /url: https://www.instagram.com/flipkart
    - img "Instagram"
  - text: "Registered Office Address:"
  - paragraph: Flipkart Internet Private Limited,
  - paragraph: Buildings Alyssa, Begonia &
  - paragraph: Clove Embassy Tech Village,
  - paragraph: Outer Ring Road, Devarabeesanahalli Village,
  - paragraph: Bengaluru, 560103,
  - paragraph: Karnataka, India
  - paragraph: "CIN : U51109KA2012PTC066107"
  - paragraph
  - paragraph:
    - text: "Telephone:"
    - link "044-45614709":
      - /url: tel:044-45614709
    - text: /
    - link "044-45714709":
      - /url: tel:044-45714709
  - img "Become a Seller"
  - link "Become a Seller":
    - /url: https://seller.flipkart.com/?utm_source=fkwebsite&utm_medium=websitedirect
  - img "Advertise"
  - text: Advertise
  - img "Gift Cards"
  - link "Gift Cards":
    - /url: /the-gift-card-store?otracker=footer_navlinks
  - img "Help Center"
  - link "Help Center":
    - /url: /helpcentre?otracker=footer_navlinks
  - text: © 2007-2026 Flipkart.com
  - img "Payment methods"
- contentinfo
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Flipkart Chrome search and Duroflex product flow', async ({ page }) => {
  4  |   await page.goto('https://www.flipkart.com/', { waitUntil: 'domcontentloaded', timeout: 60_000 });
  5  |   await page.waitForTimeout(2000);
  6  | 
> 7  |   await expect(page).toHaveTitle(/Flipkart/i);
     |                      ^ Error: expect(page).toHaveTitle(expected) failed
  8  | 
  9  |   await page.goto('https://www.flipkart.com/search?q=sofas', { waitUntil: 'domcontentloaded', timeout: 60_000 });
  10 |   await page.waitForTimeout(3000);
  11 | 
  12 |   const productLink = page.locator('a').filter({
  13 |     hasText: /Duroflex.*(Zivo|Meadow|Ease|Easy|Plus).*2\s*Seater.*Sofa/i,
  14 |   }).first();
  15 | 
  16 |   await expect(productLink).toBeVisible({ timeout: 30_000 });
  17 |   await productLink.click({ timeout: 30_000 });
  18 | 
  19 |   await page.waitForLoadState('domcontentloaded', { timeout: 30_000 }).catch(() => {});
  20 |   await page.waitForTimeout(4000);
  21 | 
  22 |   await expect(page.locator('body')).toContainText(/Duroflex|Sofa/i);
  23 | 
  24 |   const addToCart = page.getByRole('button', { name: /add to cart/i }).first();
  25 |   const buyNow = page.getByRole('button', { name: /buy now/i }).first();
  26 | 
  27 |   if (await addToCart.count()) {
  28 |     await addToCart.click({ timeout: 30_000 });
  29 |     await expect(page.locator('body')).toContainText(/Cart|Added to Cart|Go to Cart/i, { timeout: 20_000 });
  30 |     return;
  31 |   }
  32 | 
  33 |   if (await buyNow.count()) {
  34 |     await buyNow.click({ timeout: 30_000 });
  35 |     await expect(page.locator('body')).toContainText(/Login|cart|checkout/i, { timeout: 20_000 });
  36 |     return;
  37 |   }
  38 | 
  39 |   const altAdd = page.locator('button').filter({ hasText: /add to cart/i }).first();
  40 |   await expect(altAdd).toBeVisible({ timeout: 20_000 });
  41 |   await altAdd.click({ timeout: 30_000 });
  42 | });
  43 | 
  44 | test('Flipkart login flow is ready when credentials are provided', async ({ page }) => {
  45 |   const username = process.env.FLIPKART_USERNAME?.trim();
  46 |   const password = process.env.FLIPKART_PASSWORD?.trim();
  47 | 
  48 |   test.skip(!username || !password, 'Set FLIPKART_USERNAME and FLIPKART_PASSWORD to run the live login flow.');
  49 | 
  50 |   await page.goto('https://www.flipkart.com/', { waitUntil: 'domcontentloaded', timeout: 60_000 });
  51 |   await page.getByRole('link', { name: /login/i }).click({ timeout: 20_000 }).catch(() => {});
  52 | 
  53 |   const phoneInput = page.locator('input[type="text"], input[autocomplete="tel"]').first();
  54 |   if (await phoneInput.count()) {
  55 |     await phoneInput.fill(username!);
  56 |     await page.getByRole('button', { name: /request otp|continue|login/i }).first().click({ timeout: 20_000 });
  57 |   }
  58 | 
  59 |   const passwordInput = page.locator('input[type="password"]').first();
  60 |   if (await passwordInput.count()) {
  61 |     await passwordInput.fill(password!);
  62 |     await page.getByRole('button', { name: /login/i }).first().click({ timeout: 20_000 });
  63 |   }
  64 | 
  65 |   await expect(page.locator('body')).toContainText(/my account|welcome|search/i, { timeout: 30_000 });
  66 | });
  67 | 
```