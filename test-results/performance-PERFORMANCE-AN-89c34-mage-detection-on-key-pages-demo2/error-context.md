# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: performance.spec.js >> PERFORMANCE AND UI SUITE >> Regression @regression >> broken image detection on key pages
- Location: tests\performance.spec.js:34:5

# Error details

```
Error: Broken image URLs: https://demo3.openwebcreations.eu/image/cache/catalog/owc/banners/text-html-fragments-replace-anywhere-large-banner-1140x380.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/owc/banners/store-company-1140x380.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/owc/banners/eu-vat-compliant-1140x380.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/owc/banners/bundle-full-feature-replace-anywhere-large-banner-1140x380.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/owc/banners/keyword-links-replace-anywhere-large-banner-1140x380.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/owc/banners/text-html-fragments-replace-anywhere-large-banner-1140x380.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/owc/banners/store-company-1140x380.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/iphone_1-200x200.jpg, https://demo2.openwebcreations.eu/image/catalog/demo/iphone_1.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/apple_cinema_30-200x200.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/canon_eos_5d_1-200x200.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/macbook_1-200x200.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/harley-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/dell-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/disney-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/starbucks-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/nintendo-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/nfl-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/redbull-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/sony-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/cocacola-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/burgerking-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/canon-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/harley-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/dell-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/disney-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/starbucks-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/nintendo-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/nfl-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/redbull-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/sony-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/cocacola-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/burgerking-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/samsung_tab_1-200x200.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/ipod_classic_1-200x200.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/hp_1-200x200.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/sony_vaio_1-200x200.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/apple_cinema_30-200x200.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/canon_eos_5d_1-200x200.jpg

expect(received).toBeLessThanOrEqual(expected)

Expected: <= 0
Received:    39
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - list [ref=e5]:
      - listitem [ref=e6]:
        - link "" [ref=e7] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=information/contact
          - generic [ref=e8]: 
        - text: "123456789"
      - listitem [ref=e9]:
        - link " My Account" [ref=e10] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=account/account
          - generic [ref=e11]: 
          - text: My Account
      - listitem [ref=e13]:
        - link " Wish List (0)" [ref=e14] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=account/wishlist
          - generic [ref=e15]: 
          - text: Wish List (0)
      - listitem [ref=e16]:
        - link " Shopping Cart" [ref=e17] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=checkout/cart
          - generic [ref=e18]: 
          - text: Shopping Cart
      - listitem [ref=e19]:
        - link " Checkout" [ref=e20] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=checkout/checkout
          - generic [ref=e21]: 
          - text: Checkout
  - banner [ref=e22]:
    - generic [ref=e24]:
      - link "Open Web Creations" [ref=e27] [cursor=pointer]:
        - /url: https://demo3.openwebcreations.eu/index.php?route=common/home
        - img "Open Web Creations" [ref=e28]
      - generic [ref=e30]:
        - textbox "Search" [ref=e31]
        - button "" [ref=e33] [cursor=pointer]:
          - generic [ref=e34]: 
      - button " 0 item(s) - 0.00€" [ref=e37] [cursor=pointer]:
        - generic [ref=e38]: 
        - text: 0 item(s) - 0.00€
  - navigation [ref=e40]:
    - generic: 
    - list [ref=e42]:
      - listitem [ref=e43]:
        - link "Brands" [ref=e44] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/manufacturer
      - listitem [ref=e45]:
        - link "Desktops" [ref=e46] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/category&path=20
      - listitem [ref=e47]:
        - link "Laptops & Notebooks" [ref=e48] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/category&path=18
      - listitem [ref=e49]:
        - link "Components" [ref=e50] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/category&path=25
      - listitem [ref=e51]:
        - link "Tablets" [ref=e52] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/category&path=57
      - listitem [ref=e53]:
        - link "Software" [ref=e54] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/category&path=17
      - listitem [ref=e55]:
        - link "Phones & PDAs" [ref=e56] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/category&path=24
      - listitem [ref=e57]:
        - link "Cameras" [ref=e58] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/category&path=33
      - listitem [ref=e59]:
        - link "MP3 Players" [ref=e60] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/category&path=34
  - generic [ref=e63]:
    - generic [ref=e64]:
      - generic [ref=e66]:
        - link "Reusable Text/HTML Fragments Anywhere" [ref=e68] [cursor=pointer]:
          - /url: https://shop.openwebcreations.eu/reusable-texthtml-fragments-anywhere
          - img "Reusable Text/HTML Fragments Anywhere" [ref=e69]
        - link "Store Company ID/VAT/IBAN/BIC" [ref=e71] [cursor=pointer]:
          - /url: https://shop.openwebcreations.eu/all-products/store-company-id-vat-bank-on-invoice-and-contactpage
          - img "Store Company ID/VAT/IBAN/BIC" [ref=e72]
        - link "EU VAT Compliant" [ref=e74] [cursor=pointer]:
          - /url: https://shop.openwebcreations.eu/eu-vat-compliant
          - img "EU VAT Compliant" [ref=e75]
        - link "Full Featured Anywhere Bundle" [ref=e77] [cursor=pointer]:
          - /url: https://shop.openwebcreations.eu/full-featured-anywhere-bundle
          - img "Full Featured Anywhere Bundle" [ref=e78]
        - link "Keyword Links Anywhere" [ref=e80] [cursor=pointer]:
          - /url: https://shop.openwebcreations.eu/keyword-links-anywhere
          - img "Keyword Links Anywhere" [ref=e81]
        - link "Reusable Text/HTML Fragments Anywhere" [ref=e83] [cursor=pointer]:
          - /url: https://shop.openwebcreations.eu/reusable-texthtml-fragments-anywhere
          - img "Reusable Text/HTML Fragments Anywhere" [ref=e84]
        - link "Store Company ID/VAT/IBAN/BIC" [ref=e86] [cursor=pointer]:
          - /url: https://shop.openwebcreations.eu/all-products/store-company-id-vat-bank-on-invoice-and-contactpage
          - img "Store Company ID/VAT/IBAN/BIC" [ref=e87]
      - generic:
        - generic [ref=e94] [cursor=pointer]: 
        - generic [ref=e95] [cursor=pointer]: 
    - heading "Featured" [level=3] [ref=e96]
    - generic [ref=e97]:
      - generic [ref=e99]:
        - link "iPhone" [ref=e101] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=40
          - img "iPhone" [ref=e102]
        - generic [ref=e103]:
          - generic [ref=e105]: 
          - generic [ref=e106]:
            - text: 300+
            - generic [ref=e107] [cursor=pointer]: 
        - generic [ref=e108]:
          - generic [ref=e110]: 
          - generic [ref=e111]:
            - text: 2-3 Days
            - generic [ref=e112] [cursor=pointer]: 
        - generic [ref=e114]:
          - heading "iPhone" [level=4] [ref=e115]:
            - link "iPhone" [ref=e116] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=40
          - generic [ref=e117]:
            - text: Brand
            - link "Apple" [ref=e119] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/manufacturer/info&manufacturer_id=8
          - paragraph [ref=e121]:
            - img [ref=e122]
            - text: iPhone is a revolutionary new mobile phone that allows you to make a call by simply tapping a na...
          - paragraph [ref=e123]:
            - text: 101.00€
            - generic [ref=e124]: "Ex Tax: 101.00€"
          - generic [ref=e125]: "Sold: 7"
          - generic [ref=e126]: "Viewed: 6691"
        - generic [ref=e127]:
          - button " Add to Cart" [ref=e128] [cursor=pointer]:
            - generic [ref=e129]: 
            - text: Add to Cart
          - button "" [ref=e130] [cursor=pointer]:
            - generic [ref=e131]: 
          - button "" [ref=e132] [cursor=pointer]:
            - generic [ref=e133]: 
      - generic [ref=e135]:
        - link "Apple Cinema 30\"" [ref=e137] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=42
          - img "Apple Cinema 30\"" [ref=e138]
        - generic [ref=e139]:
          - generic [ref=e141]: 
          - generic [ref=e142]:
            - text: Out Of Stock
            - generic [ref=e143] [cursor=pointer]: 
        - generic [ref=e144]:
          - generic [ref=e146]: 
          - generic [ref=e147]:
            - text: 2-3 Days
            - generic [ref=e148] [cursor=pointer]: 
        - generic [ref=e150]:
          - heading "Apple Cinema 30\"" [level=4] [ref=e151]:
            - link "Apple Cinema 30\"" [ref=e152] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=42
          - generic [ref=e153]:
            - text: Brand
            - link "Apple" [ref=e155] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/manufacturer/info&manufacturer_id=8
          - paragraph [ref=e157]:
            - generic [ref=e158]:
              - text: The 30-inch Apple Cinema HD Display delivers an amazing
              - generic [ref=e159]: 2560 x 1600
              - text: pixel resolution. Designed sp...
          - paragraph [ref=e160]:
            - text: 90.00€ 100.00€
            - generic [ref=e161]: "Ex Tax: 90.00€"
          - generic [ref=e162]: "Sold: 0"
          - generic [ref=e163]: "Viewed: 5056"
        - generic [ref=e164]:
          - button "Out of stock" [disabled]:  Out of stock
          - button "" [ref=e165] [cursor=pointer]:
            - generic [ref=e166]: 
          - button "" [ref=e167] [cursor=pointer]:
            - generic [ref=e168]: 
      - generic [ref=e170]:
        - link "Canon EOS 5D" [ref=e172] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=30
          - img "Canon EOS 5D" [ref=e173]
        - generic [ref=e174]:
          - generic [ref=e176]: 
          - generic [ref=e177]: Pre-Order
        - generic [ref=e178]:
          - generic [ref=e180]: 
          - generic [ref=e181]:
            - text: 2-3 Days
            - generic [ref=e182] [cursor=pointer]: 
        - generic [ref=e184]:
          - heading "Canon EOS 5D" [level=4] [ref=e185]:
            - link "Canon EOS 5D" [ref=e186] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=30
          - generic [ref=e187]:
            - text: Brand
            - link "Canon" [ref=e189] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/manufacturer/info&manufacturer_id=9
          - paragraph [ref=e191]:
            - link "Canon" [ref=e192] [cursor=pointer]:
              - /url: index.php?route=product/manufacturer/info&manufacturer_id=9
            - text: EOS 5D
            - link "Canon" [ref=e193] [cursor=pointer]:
              - /url: index.php?route=product/manufacturer/info&manufacturer_id=9
            - text: EOS 5D
            - link "Canon" [ref=e194] [cursor=pointer]:
              - /url: index.php?route=product/manufacturer/info&manufacturer_id=9
            - text: EOS 5D
            - link "Canon" [ref=e195] [cursor=pointer]:
              - /url: index.php?route=product/manufacturer/info&manufacturer_id=9
            - text: EOS 5D
          - paragraph [ref=e196]:
            - text: 80.00€ 100.00€
            - generic [ref=e197]: "Ex Tax: 80.00€"
          - generic [ref=e198]: "Sold: 7"
          - generic [ref=e199]: "Viewed: 3702"
        - generic [ref=e200]:
          - button "Add to Cart" [ref=e201] [cursor=pointer]
          - button "" [ref=e202] [cursor=pointer]:
            - generic [ref=e203]: 
          - button "" [ref=e204] [cursor=pointer]:
            - generic [ref=e205]: 
      - generic [ref=e207]:
        - link "MacBook" [ref=e209] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=43
          - img "MacBook" [ref=e210]
        - generic [ref=e211]:
          - generic [ref=e213]: 
          - generic [ref=e214]:
            - text: 300+
            - generic [ref=e215] [cursor=pointer]: 
        - generic [ref=e216]:
          - generic [ref=e218]: 
          - generic [ref=e219]:
            - text: 2-3 Days
            - generic [ref=e220] [cursor=pointer]: 
        - generic [ref=e222]:
          - heading "MacBook" [level=4] [ref=e223]:
            - link "MacBook" [ref=e224] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=43
          - generic [ref=e225]:
            - text: Brand
            - link "Apple" [ref=e227] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/manufacturer/info&manufacturer_id=8
          - generic [ref=e229]:
            - paragraph [ref=e230]:
              - generic [ref=e231]:
                - text: Intel
                - link "Core" [ref=e232] [cursor=pointer]:
                  - /url: https://www.fair-vision.eu
                - text: "2"
                - link "Duo" [ref=e233] [cursor=pointer]:
                  - /url: https://www.fair-vision.eu
                - link "processor" [ref=e234] [cursor=pointer]:
                  - /url: https://www.fair-vision.eu
            - paragraph [ref=e235]:
              - text: Powered by an Intel
              - link "Core" [ref=e236] [cursor=pointer]:
                - /url: https://www.fair-vision.eu
              - text: "2"
              - link "Duo" [ref=e237] [cursor=pointer]:
                - /url: https://www.fair-vision.eu
              - link "processor" [ref=e238] [cursor=pointer]:
                - /url: https://www.fair-vision.eu
              - text: at speeds up to ...
          - paragraph [ref=e239]:
            - text: 500.00€
            - generic [ref=e240]: "Ex Tax: 500.00€"
          - generic [ref=e241]: "Sold: 0"
          - generic [ref=e242]: "Viewed: 2586"
        - generic [ref=e243]:
          - button " Add to Cart" [ref=e244] [cursor=pointer]:
            - generic [ref=e245]: 
            - text: Add to Cart
          - button "" [ref=e246] [cursor=pointer]:
            - generic [ref=e247]: 
          - button "" [ref=e248] [cursor=pointer]:
            - generic [ref=e249]: 
    - generic [ref=e250]:
      - generic [ref=e252]:
        - img "Harley Davidson" [ref=e254]
        - img "Dell" [ref=e256]
        - img "Disney" [ref=e258]
        - img "Starbucks" [ref=e260]
        - img "Nintendo" [ref=e262]
        - img "NFL" [ref=e264]
        - img "RedBull" [ref=e266]
        - img "Sony" [ref=e268]
        - img "Coca Cola" [ref=e270]
        - img "Burger King" [ref=e272]
        - img "Canon" [ref=e274]
        - img "Harley Davidson" [ref=e276]
        - img "Dell" [ref=e278]
        - img "Disney" [ref=e280]
        - img "Starbucks" [ref=e282]
        - img "Nintendo" [ref=e284]
        - img "NFL" [ref=e286]
        - img "RedBull" [ref=e288]
        - img "Sony" [ref=e290]
        - img "Coca Cola" [ref=e292]
        - img "Burger King" [ref=e294]
      - generic:
        - generic [ref=e307] [cursor=pointer]: 
        - generic [ref=e308] [cursor=pointer]: 
    - heading "Latest" [level=3] [ref=e309]
    - generic [ref=e310]:
      - generic [ref=e312]:
        - link "Samsung Galaxy Tab 10.1" [ref=e314] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=49
          - img "Samsung Galaxy Tab 10.1" [ref=e315]
        - generic [ref=e316]:
          - generic [ref=e318]: 
          - generic [ref=e319]:
            - text: Out Of Stock
            - generic [ref=e320] [cursor=pointer]: 
        - generic [ref=e321]:
          - generic [ref=e323]: 
          - generic [ref=e324]:
            - text: 2-3 Days
            - generic [ref=e325] [cursor=pointer]: 
        - generic [ref=e327]:
          - heading "Samsung Galaxy Tab 10.1" [level=4] [ref=e328]:
            - link "Samsung Galaxy Tab 10.1" [ref=e329] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=49
          - paragraph [ref=e332]: Samsung Galaxy Tab 10.1, is the world’s thinnest tablet, measuring 8.6 mm thickness, running w...
          - paragraph [ref=e333]:
            - text: 199.99€
            - generic [ref=e334]: "Ex Tax: 199.99€"
          - generic [ref=e335]: "Sold: 0"
          - generic [ref=e336]: "Viewed: 1304"
        - generic [ref=e337]:
          - button "Out of stock" [disabled]:  Out of stock
          - button "" [ref=e338] [cursor=pointer]:
            - generic [ref=e339]: 
          - button "" [ref=e340] [cursor=pointer]:
            - generic [ref=e341]: 
      - generic [ref=e343]:
        - link "iPod Classic" [ref=e345] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=48
          - img "iPod Classic" [ref=e346]
        - generic [ref=e347]:
          - generic [ref=e349]: 
          - generic [ref=e350]:
            - text: 300+
            - generic [ref=e351] [cursor=pointer]: 
        - generic [ref=e352]:
          - generic [ref=e354]: 
          - generic [ref=e355]:
            - text: 2-3 Days
            - generic [ref=e356] [cursor=pointer]: 
        - generic [ref=e358]:
          - heading "iPod Classic" [level=4] [ref=e359]:
            - link "iPod Classic" [ref=e360] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=48
          - generic [ref=e361]:
            - text: Brand
            - link "Apple" [ref=e363] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/manufacturer/info&manufacturer_id=8
          - generic [ref=e366]:
            - paragraph [ref=e367]:
              - strong [ref=e368]: More room to move.
            - paragraph [ref=e369]: With 80GB or 160GB of storage and up to 40 hours of batter...
          - paragraph [ref=e370]:
            - text: 100.00€
            - generic [ref=e371]: "Ex Tax: 100.00€"
          - generic [ref=e372]: "Sold: 1"
          - generic [ref=e373]: "Viewed: 3095"
        - generic [ref=e374]:
          - button " Add to Cart" [ref=e375] [cursor=pointer]:
            - generic [ref=e376]: 
            - text: Add to Cart
          - button "" [ref=e377] [cursor=pointer]:
            - generic [ref=e378]: 
          - button "" [ref=e379] [cursor=pointer]:
            - generic [ref=e380]: 
      - generic [ref=e382]:
        - link "HP LP3065" [ref=e384] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=47
          - img "HP LP3065" [ref=e385]
        - generic [ref=e386]:
          - generic [ref=e388]: 
          - text: "10"
        - generic [ref=e389]:
          - generic [ref=e391]: 
          - generic [ref=e392]:
            - text: 2-3 Days
            - generic [ref=e393] [cursor=pointer]: 
        - generic [ref=e395]:
          - heading "HP LP3065" [level=4] [ref=e396]:
            - link "HP LP3065" [ref=e397] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=47
          - generic [ref=e398]:
            - text: Brand
            - link "Hewlett-Packard" [ref=e400] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/manufacturer/info&manufacturer_id=7
          - paragraph [ref=e402]: Stop your co-workers in their tracks with the stunning new 30-inch diagonal HP LP3065 Flat Pan...
          - paragraph [ref=e403]:
            - text: 100.00€
            - generic [ref=e404]: "Ex Tax: 100.00€"
          - generic [ref=e405]: "Sold: 0"
          - generic [ref=e406]: "Viewed: 2904"
        - generic [ref=e407]:
          - button " Add to Cart" [ref=e408] [cursor=pointer]:
            - generic [ref=e409]: 
            - text: Add to Cart
          - button "" [ref=e410] [cursor=pointer]:
            - generic [ref=e411]: 
          - button "" [ref=e412] [cursor=pointer]:
            - generic [ref=e413]: 
      - generic [ref=e415]:
        - link "Sony VAIO" [ref=e417] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=46
          - img "Sony VAIO" [ref=e418]
        - generic [ref=e419]:
          - generic [ref=e421]: 
          - generic [ref=e422]:
            - text: 300+
            - generic [ref=e423] [cursor=pointer]: 
        - generic [ref=e424]:
          - generic [ref=e426]: 
          - generic [ref=e427]:
            - text: 2-3 Days
            - generic [ref=e428] [cursor=pointer]: 
        - generic [ref=e430]:
          - heading "Sony VAIO" [level=4] [ref=e431]:
            - link "Sony VAIO" [ref=e432] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=46
          - generic [ref=e433]:
            - text: Brand
            - link "Sony" [ref=e435] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/manufacturer/info&manufacturer_id=10
          - generic [ref=e437]: Unprecedented power. The next generation of processing technology has arrived. Built into the ...
          - paragraph [ref=e438]:
            - text: 1,000.00€
            - generic [ref=e439]: "Ex Tax: 1,000.00€"
          - generic [ref=e440]: "Sold: 0"
          - generic [ref=e441]: "Viewed: 2544"
        - generic [ref=e442]:
          - button " Add to Cart" [ref=e443] [cursor=pointer]:
            - generic [ref=e444]: 
            - text: Add to Cart
          - button "" [ref=e445] [cursor=pointer]:
            - generic [ref=e446]: 
          - button "" [ref=e447] [cursor=pointer]:
            - generic [ref=e448]: 
    - heading "Specials" [level=3] [ref=e449]
    - generic [ref=e450]:
      - generic [ref=e452]:
        - link "Apple Cinema 30\"" [ref=e454] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=42
          - img "Apple Cinema 30\"" [ref=e455]
        - generic [ref=e456]:
          - generic [ref=e458]: 
          - generic [ref=e459]:
            - text: Out Of Stock
            - generic [ref=e460] [cursor=pointer]: 
        - generic [ref=e461]:
          - generic [ref=e463]: 
          - generic [ref=e464]:
            - text: 2-3 Days
            - generic [ref=e465] [cursor=pointer]: 
        - generic [ref=e467]:
          - heading "Apple Cinema 30\"" [level=4] [ref=e468]:
            - link "Apple Cinema 30\"" [ref=e469] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=42
          - generic [ref=e470]:
            - text: Brand
            - link "Apple" [ref=e472] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/manufacturer/info&manufacturer_id=8
          - paragraph [ref=e474]:
            - generic [ref=e475]:
              - text: The 30-inch Apple Cinema HD Display delivers an amazing
              - generic [ref=e476]: 2560 x 1600
              - text: pixel resolution. Designed sp...
          - paragraph [ref=e477]:
            - text: 90.00€ 100.00€
            - generic [ref=e478]: "Ex Tax: 90.00€"
          - generic [ref=e479]: "Sold: 0"
          - generic [ref=e480]: "Viewed: 5056"
        - generic [ref=e481]:
          - button "Out of stock" [disabled]:  Out of stock
          - button "" [ref=e482] [cursor=pointer]:
            - generic [ref=e483]: 
          - button "" [ref=e484] [cursor=pointer]:
            - generic [ref=e485]: 
      - generic [ref=e487]:
        - link "Canon EOS 5D" [ref=e489] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=30
          - img "Canon EOS 5D" [ref=e490]
        - generic [ref=e491]:
          - generic [ref=e493]: 
          - generic [ref=e494]: Pre-Order
        - generic [ref=e495]:
          - generic [ref=e497]: 
          - generic [ref=e498]:
            - text: 2-3 Days
            - generic [ref=e499] [cursor=pointer]: 
        - generic [ref=e501]:
          - heading "Canon EOS 5D" [level=4] [ref=e502]:
            - link "Canon EOS 5D" [ref=e503] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/product&product_id=30
          - generic [ref=e504]:
            - text: Brand
            - link "Canon" [ref=e506] [cursor=pointer]:
              - /url: https://demo3.openwebcreations.eu/index.php?route=product/manufacturer/info&manufacturer_id=9
          - paragraph [ref=e508]:
            - link "Canon" [ref=e509] [cursor=pointer]:
              - /url: index.php?route=product/manufacturer/info&manufacturer_id=9
            - text: EOS 5D
            - link "Canon" [ref=e510] [cursor=pointer]:
              - /url: index.php?route=product/manufacturer/info&manufacturer_id=9
            - text: EOS 5D
            - link "Canon" [ref=e511] [cursor=pointer]:
              - /url: index.php?route=product/manufacturer/info&manufacturer_id=9
            - text: EOS 5D
            - link "Canon" [ref=e512] [cursor=pointer]:
              - /url: index.php?route=product/manufacturer/info&manufacturer_id=9
            - text: EOS 5D
          - paragraph [ref=e513]:
            - text: 80.00€ 100.00€
            - generic [ref=e514]: "Ex Tax: 80.00€"
          - generic [ref=e515]: "Sold: 7"
          - generic [ref=e516]: "Viewed: 3702"
        - generic [ref=e517]:
          - button "Add to Cart" [ref=e518] [cursor=pointer]
          - button "" [ref=e519] [cursor=pointer]:
            - generic [ref=e520]: 
          - button "" [ref=e521] [cursor=pointer]:
            - generic [ref=e522]: 
  - contentinfo [ref=e523]:
    - generic [ref=e524]:
      - generic [ref=e525]:
        - generic [ref=e526]:
          - heading "Information" [level=5] [ref=e527]
          - list [ref=e528]:
            - listitem [ref=e529]:
              - link "Demo Replace Anywhere" [ref=e530] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=information/information&information_id=12
            - listitem [ref=e531]:
              - link "About Us" [ref=e532] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=information/information&information_id=4
            - listitem [ref=e533]:
              - link "Delivery Information" [ref=e534] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=information/information&information_id=6
            - listitem [ref=e535]:
              - link "Privacy Policy" [ref=e536] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=information/information&information_id=3
            - listitem [ref=e537]:
              - link "Terms & Conditions" [ref=e538] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=information/information&information_id=5
        - generic [ref=e539]:
          - heading "Customer Service" [level=5] [ref=e540]
          - list [ref=e541]:
            - listitem [ref=e542]:
              - link "Contact Us" [ref=e543] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=information/contact
            - listitem [ref=e544]:
              - link "Returns" [ref=e545] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=account/return/add
            - listitem [ref=e546]:
              - link "Site Map" [ref=e547] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=information/sitemap
        - generic [ref=e548]:
          - heading "Extras" [level=5] [ref=e549]
          - list [ref=e550]:
            - listitem [ref=e551]:
              - link "Brands" [ref=e552] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=product/manufacturer
            - listitem [ref=e553]:
              - link "Gift Certificates" [ref=e554] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=account/voucher
            - listitem [ref=e555]:
              - link "Affiliate" [ref=e556] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=affiliate/login
            - listitem [ref=e557]:
              - link "Specials" [ref=e558] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=product/special
        - generic [ref=e559]:
          - heading "My Account" [level=5] [ref=e560]
          - list [ref=e561]:
            - listitem [ref=e562]:
              - link "My Account" [ref=e563] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=account/account
            - listitem [ref=e564]:
              - link "Order History" [ref=e565] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=account/order
            - listitem [ref=e566]:
              - link "Wish List" [ref=e567] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=account/wishlist
            - listitem [ref=e568]:
              - link "Newsletter" [ref=e569] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=account/newsletter
      - separator [ref=e570]
      - paragraph [ref=e571]:
        - text: Powered By
        - link "OpenCart" [ref=e572] [cursor=pointer]:
          - /url: http://www.opencart.com
        - text: Open Web Creations © 2026
```

# Test source

```ts
  1  | const { expect } = require('@playwright/test');
  2  | 
  3  | class BasePage {
  4  |   constructor(page) {
  5  |     this.page = page;
  6  |   }
  7  | 
  8  |   async goto(path = '/') {
  9  |     await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  10 |   }
  11 | 
  12 |   async expectUrlContains(value) {
  13 |     await expect(this.page).toHaveURL(new RegExp(value));
  14 |   }
  15 | 
  16 |   async expectNoBlankPage() {
  17 |     await expect(this.page.locator('body')).toBeVisible();
  18 |     const metrics = await this.page.evaluate(() => {
  19 |       const body = document.body;
  20 |       const textLength = (body?.innerText || '').trim().length;
  21 |       const bodyHeight = body ? body.scrollHeight : 0;
  22 |       const bodyWidth = body ? body.scrollWidth : 0;
  23 |       return { textLength, bodyHeight, bodyWidth };
  24 |     });
  25 | 
  26 |     expect(metrics.bodyHeight, 'Body height indicates a blank page').toBeGreaterThan(100);
  27 |     expect(metrics.bodyWidth, 'Body width indicates a blank page').toBeGreaterThan(100);
  28 |     expect(metrics.textLength, 'Body text is unexpectedly empty').toBeGreaterThan(5);
  29 |   }
  30 | 
  31 |   async getBrokenImages() {
  32 |     return this.page.evaluate(() => {
  33 |       const images = Array.from(document.images || []);
  34 |       return images
  35 |         .filter((img) => img.src && (!img.complete || img.naturalWidth === 0))
  36 |         .map((img) => img.src);
  37 |     });
  38 |   }
  39 | 
  40 |   async expectNoBrokenImages(maxAllowed = 0) {
  41 |     const broken = await this.getBrokenImages();
  42 |     expect(
  43 |       broken.length,
  44 |       `Broken image URLs: ${broken.join(', ')}`
> 45 |     ).toBeLessThanOrEqual(maxAllowed);
     |       ^ Error: Broken image URLs: https://demo3.openwebcreations.eu/image/cache/catalog/owc/banners/text-html-fragments-replace-anywhere-large-banner-1140x380.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/owc/banners/store-company-1140x380.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/owc/banners/eu-vat-compliant-1140x380.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/owc/banners/bundle-full-feature-replace-anywhere-large-banner-1140x380.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/owc/banners/keyword-links-replace-anywhere-large-banner-1140x380.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/owc/banners/text-html-fragments-replace-anywhere-large-banner-1140x380.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/owc/banners/store-company-1140x380.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/iphone_1-200x200.jpg, https://demo2.openwebcreations.eu/image/catalog/demo/iphone_1.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/apple_cinema_30-200x200.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/canon_eos_5d_1-200x200.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/macbook_1-200x200.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/harley-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/dell-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/disney-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/starbucks-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/nintendo-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/nfl-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/redbull-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/sony-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/cocacola-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/burgerking-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/canon-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/harley-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/dell-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/disney-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/starbucks-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/nintendo-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/nfl-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/redbull-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/sony-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/cocacola-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/manufacturer/burgerking-130x100.png, https://demo3.openwebcreations.eu/image/cache/catalog/demo/samsung_tab_1-200x200.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/ipod_classic_1-200x200.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/hp_1-200x200.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/sony_vaio_1-200x200.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/apple_cinema_30-200x200.jpg, https://demo3.openwebcreations.eu/image/cache/catalog/demo/canon_eos_5d_1-200x200.jpg
  46 |   }
  47 | }
  48 | 
  49 | module.exports = { BasePage };
  50 | 
```