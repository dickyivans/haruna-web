// Data menu Haruna — ditranskrip dari "The Menu Book" (37 halaman).
// Harga dipertahankan persis seperti di buku menu (termasuk angka seperti Rp 24.545).
// Field `page` menunjuk ke halaman buku menu di public/menu-book/page-<n>.jpg
// sehingga kartu produk bisa dibuka langsung di viewer flipbook pada halaman terkait.

export type MenuCategory =
  | "Signature"
  | "Coffee"
  | "Non-Coffee"
  | "Makanan"
  | "Camilan"
  | "Kids"

export interface MenuVariant {
  label: string
  price: string
}

export interface MenuItem {
  name: string
  desc: string
  /** Harga tampil untuk item harga tunggal. Kosong jika memakai `variants`. */
  price?: string
  /** Harga ber-varian (mis. Arabica / Blend / Special Beans). */
  variants?: MenuVariant[]
  /** Harga sebelum promo (dicoret). */
  priceBefore?: string
  /** Nilai harga terendah (rupiah) untuk pengurutan & label "mulai". */
  from: number
  series: string
  category: MenuCategory
  /** Nomor halaman di buku menu (untuk deep-link ke flipbook). */
  page: number
  badge?: string
}

export interface MenuSeries {
  /** Nama series persis seperti di buku. */
  name: string
  category: MenuCategory
  tagline: string
}

/** Urutan & metadata series sesuai buku menu. */
export const MENU_SERIES: MenuSeries[] = [
  { name: "Signature Series", category: "Signature", tagline: "Coffee & Non-Coffee Based" },
  { name: "Signature Drink", category: "Signature", tagline: "Milk & Coffee Based" },
  { name: "New Menu", category: "Signature", tagline: "Racikan terbaru kami" },
  { name: "Coffee Series", category: "Coffee", tagline: "Coffee Based" },
  { name: "To-Go Series", category: "Coffee", tagline: "Kopi untuk dibawa pulang" },
  { name: "Manual Bar", category: "Coffee", tagline: "Coffee & Tea Based" },
  { name: "Non-Coffee Drink", category: "Non-Coffee", tagline: "Non-Coffee Based" },
  { name: "Tea Series", category: "Non-Coffee", tagline: "Tea Based" },
  { name: "Matcha Series", category: "Non-Coffee", tagline: "Ceremonial grade matcha" },
  { name: "Mocktail Series", category: "Non-Coffee", tagline: "Mocktail menyegarkan" },
  { name: "Nasi Bakar", category: "Makanan", tagline: "Dibungkus daun pisang" },
  { name: "New Launch", category: "Makanan", tagline: "Makanan besar terbaru" },
  { name: "Local's Favourite", category: "Makanan", tagline: "Nasi goreng & masakan rumahan" },
  { name: "Breakfast", category: "Makanan", tagline: "Bubur & Soto" },
  { name: "Rice", category: "Makanan", tagline: "Hidangan nasi" },
  { name: "Rice Bowl", category: "Makanan", tagline: "Haruna's Rice Bowl" },
  { name: "Curry Series", category: "Makanan", tagline: "Kari ala Jepang" },
  { name: "Salad & Steak", category: "Makanan", tagline: "Salad & Steak" },
  { name: "Pasta", category: "Makanan", tagline: "Pasta" },
  { name: "Others", category: "Makanan", tagline: "Mie & nasi favorit" },
  { name: "Snacks", category: "Camilan", tagline: "Cemilan renyah" },
  { name: "Toast", category: "Camilan", tagline: "Roti panggang manis & gurih" },
  { name: "Chicken Wing", category: "Camilan", tagline: "Original & Spicy" },
  { name: "Kids Meal", category: "Kids", tagline: "Menu spesial si kecil" },
]

export const MENU_ITEMS: MenuItem[] = [
  // ── Signature Series (hal. 1) ──
  { name: "Kopi Susu Haruna", desc: "Kopi susu dengan base sirup spesial.", price: "Rp 24.545", from: 24545, series: "Signature Series", category: "Signature", page: 1, badge: "Signature" },
  { name: "Kopi Susu Aren", desc: "Kopi susu creamy dengan gula aren.", price: "Rp 24.545", from: 24545, series: "Signature Series", category: "Signature", page: 1 },
  { name: "Kopi Susu Cokelat", desc: "Kopi susu dengan sirup cokelat.", price: "Rp 24.545", from: 24545, series: "Signature Series", category: "Signature", page: 1 },
  { name: "Kopi Susu Bersama", desc: "Kopi susu creamy yang manis dan gurih.", price: "Rp 20.000", from: 20000, series: "Signature Series", category: "Signature", page: 1, badge: "Best Value" },
  { name: "Cafe Con Hielo", desc: "Espresso dengan es — bold dan menyegarkan.", price: "Rp 24.545", from: 24545, series: "Signature Series", category: "Signature", page: 1 },
  { name: "Spanish Latte", desc: "Latte manis ala Spanyol dengan susu kental.", price: "Rp 25.454", from: 25454, series: "Signature Series", category: "Signature", page: 1 },
  { name: "Seasalt Latte", desc: "Latte dengan sentuhan garam laut yang gurih-manis.", price: "Rp 31.818", from: 31818, series: "Signature Series", category: "Signature", page: 1 },

  // ── Signature Drink (hal. 2 & 3) ──
  { name: "Salted Caramel Coffee", desc: "Kopi susu dengan sirup karamel.", price: "Rp 28.182", from: 28182, series: "Signature Drink", category: "Signature", page: 2 },
  { name: "Pistachio Latte", desc: "Espresso, pistachio, milk foam, dan garnish kacang.", price: "Rp 31.818", from: 31818, series: "Signature Drink", category: "Signature", page: 2 },
  { name: "Orangeppresso", desc: "Mocktail coffee dengan base sirup orange.", price: "Rp 30.000", from: 30000, series: "Signature Drink", category: "Signature", page: 2 },
  { name: "Milk Tea with Jelly", desc: "Teh susu dengan jelly gula aren.", price: "Rp 27.273", from: 27273, series: "Signature Drink", category: "Signature", page: 3 },
  { name: "Es Kopi Jelly", desc: "Es kopi susu dengan jelly gula aren.", price: "Rp 24.545", from: 24545, series: "Signature Drink", category: "Signature", page: 3 },
  { name: "Sweet Crunch", desc: "Susu caramel dengan campuran choco crunchy.", price: "Rp 28.182", from: 28182, series: "Signature Drink", category: "Signature", page: 3 },
  { name: "Strawberry Milk", desc: "Susu dengan selai dan topping buah stroberi.", price: "Rp 26.364", from: 26364, series: "Signature Drink", category: "Signature", page: 3 },

  // ── New Menu (hal. 4 & 13) ──
  { name: "Black Peach", desc: "Perpaduan espresso dan peach yang menyegarkan, cita rasa kopi kuat dengan sentuhan buah.", price: "Rp 28.182", from: 28182, series: "New Menu", category: "Signature", page: 4, badge: "Baru" },
  { name: "Butterscotch", desc: "Kopi susu creamy dengan rasa manis butter, ditambah topping crumble.", price: "Rp 31.818", from: 31818, series: "New Menu", category: "Signature", page: 4, badge: "Baru" },
  { name: "Aerocanno", desc: "Harmoni manis alami gula aren, segarnya asam manis raspberry, dan kuatnya espresso.", price: "Rp 22.700", priceBefore: "Rp 28.000", from: 22700, series: "New Menu", category: "Signature", page: 13, badge: "Promo" },
  { name: "Creamy Banoffee", desc: "Espresso premium berpadu susu creamy dan sentuhan pisang lembut beraroma tropis.", price: "Rp 25.000", priceBefore: "Rp 32.000", from: 25000, series: "New Menu", category: "Signature", page: 13, badge: "Promo" },

  // ── Coffee Series (hal. 5 & 6) ──
  { name: "Americano", desc: "Espresso dengan air — bersih, segar, penuh karakter.", variants: [{ label: "Arabica / Blend", price: "Rp 20.000" }, { label: "Special Beans", price: "Rp 24.545" }], from: 20000, series: "Coffee Series", category: "Coffee", page: 5 },
  { name: "Espresso", desc: "Inti sari kopi yang strong dan bold.", variants: [{ label: "Arabica / Blend", price: "Rp 18.189" }, { label: "Special Beans", price: "Rp 22.727" }], from: 18189, series: "Coffee Series", category: "Coffee", page: 5 },
  { name: "Affogato", desc: "Espresso dengan es krim vanilla.", price: "Rp 24.545", from: 24545, series: "Coffee Series", category: "Coffee", page: 5 },
  { name: "Cappucino", desc: "Espresso dengan foam susu yang lembut.", variants: [{ label: "Arabica / Blend", price: "Rp 28.182" }, { label: "Special Beans", price: "Rp 31.818" }], from: 28182, series: "Coffee Series", category: "Coffee", page: 6 },
  { name: "Latte", desc: "Espresso dengan susu segar dan latte art.", variants: [{ label: "Arabica / Blend", price: "Rp 29.090" }, { label: "Special Beans", price: "Rp 31.818" }], from: 29090, series: "Coffee Series", category: "Coffee", page: 6 },
  { name: "Triple Booster", desc: "Varian kopi 3 rasa (Black Coffee, Coffee Latte, Haruna Signature) yang lembut, hangat dan menenangkan.", price: "Rp 54.545", from: 54545, series: "Coffee Series", category: "Coffee", page: 6, badge: "Sharing" },

  // ── To-Go Series (hal. 7) ──
  { name: "Kopi Susu 1 Liter", desc: "Kopi susu kemasan 1 liter untuk dibawa pulang.", variants: [{ label: "Haruna", price: "Rp 90.000" }, { label: "Bersama", price: "Rp 84.545" }], from: 84545, series: "To-Go Series", category: "Coffee", page: 7 },
  { name: "Kopi Susu Aren Can", desc: "Kopi susu aren kemasan kaleng 220 ml.", price: "Rp 32.727", from: 32727, series: "To-Go Series", category: "Coffee", page: 7 },
  { name: "Kopi Susu Haruna Can", desc: "Kopi susu Haruna kemasan kaleng 220 ml. Tersedia di Haruna 2.0 Teuku Umar.", price: "Rp 32.727", from: 32727, series: "To-Go Series", category: "Coffee", page: 7 },

  // ── Manual Bar (hal. 8) ──
  { name: "Filter Coffee", desc: "Seduh manual single origin — pilihan Japanese drip atau V60.", price: "Rp 28.182", from: 28182, series: "Manual Bar", category: "Coffee", page: 8 },
  { name: "Specialty Tea", desc: "Pilihan teh: Green Tea, Forest Berries, 4 Red Fruits, Pure Chamomile, English Breakfast.", price: "Rp 28.182", from: 28182, series: "Manual Bar", category: "Coffee", page: 8 },

  // ── Non-Coffee Drink (hal. 9) ──
  { name: "Kelepon Latte", desc: "Susu dengan cita rasa gula aren.", price: "Rp 28.182", from: 28182, series: "Non-Coffee Drink", category: "Non-Coffee", page: 9 },
  { name: "Taro Latte", desc: "Susu dengan cita rasa talas.", price: "Rp 28.182", from: 28182, series: "Non-Coffee Drink", category: "Non-Coffee", page: 9 },
  { name: "Cotton Candy Blue", desc: "Susu rasa vanilla blue dengan topping marshmallow.", price: "Rp 28.182", from: 28182, series: "Non-Coffee Drink", category: "Non-Coffee", page: 9 },
  { name: "Red Velvet", desc: "Susu dengan cita rasa red velvet.", price: "Rp 28.182", from: 28182, series: "Non-Coffee Drink", category: "Non-Coffee", page: 9 },
  { name: "Chocolate", desc: "Susu dengan dark chocolate yang creamy.", price: "Rp 28.182", from: 28182, series: "Non-Coffee Drink", category: "Non-Coffee", page: 9 },
  { name: "Matcha", desc: "Susu dengan powder base matcha.", price: "Rp 28.182", from: 28182, series: "Non-Coffee Drink", category: "Non-Coffee", page: 9 },

  // ── Tea Series (hal. 10) ──
  { name: "Peach Tea", desc: "Teh peach yang menyegarkan.", price: "Rp 20.000", from: 20000, series: "Tea Series", category: "Non-Coffee", page: 10 },
  { name: "Lychee Tea", desc: "Teh dengan aroma leci yang khas.", price: "Rp 20.000", from: 20000, series: "Tea Series", category: "Non-Coffee", page: 10 },

  // ── Matcha Series (hal. 11) ──
  { name: "Usucha", desc: "Ceremonial grade matcha tanpa susu (water based).", variants: [{ label: "Wakatake", price: "Rp 50.000" }, { label: "Yuki", price: "Rp 34.545" }], from: 34545, series: "Matcha Series", category: "Non-Coffee", page: 11 },
  { name: "Matcha Latte", desc: "Ceremonial grade matcha dengan perpaduan susu segar.", variants: [{ label: "Wakatake", price: "Rp 60.000" }, { label: "Yuki", price: "Rp 44.545" }], from: 44545, series: "Matcha Series", category: "Non-Coffee", page: 11 },

  // ── Mocktail Series (hal. 12) ──
  { name: "Sunset", desc: "Minuman soda perpaduan rasa buah mangga, nanas, dan mint.", price: "Rp 24.545", from: 24545, series: "Mocktail Series", category: "Non-Coffee", page: 12 },
  { name: "Strawberry Squash", desc: "Minuman soda dengan buah stroberi dan lemon.", price: "Rp 24.545", from: 24545, series: "Mocktail Series", category: "Non-Coffee", page: 12 },
  { name: "Lalita", desc: "Minuman soda dengan rasa beri dan peach.", price: "Rp 24.545", from: 24545, series: "Mocktail Series", category: "Non-Coffee", page: 12 },
  { name: "Agni", desc: "Mocktail teh dengan beri dan lemon.", price: "Rp 24.545", from: 24545, series: "Mocktail Series", category: "Non-Coffee", page: 12 },
  { name: "Krisna", desc: "Minuman soda dengan sirup blue lagoon, leci, dan mint.", price: "Rp 24.545", from: 24545, series: "Mocktail Series", category: "Non-Coffee", page: 12 },

  // ── Nasi Bakar (hal. 14) ──
  { name: "Nasi Bakar Haruna", desc: "Nasi bakar harum dibungkus daun pisang, topping ayam suwir pedas gurih dan kemangi segar.", price: "Rp 23.000", from: 23000, series: "Nasi Bakar", category: "Makanan", page: 14, badge: "Khas" },

  // ── New Launch (hal. 15) ──
  { name: "Mie Goreng Jawa", desc: "Mie lembut dengan perpaduan rasa manis dan gurih.", price: "Rp 31.818", from: 31818, series: "New Launch", category: "Makanan", page: 15, badge: "Baru" },
  { name: "Ayam Sambal Matah", desc: "Ayam juicy dengan sambal matah pedas segar, nasi hangat, dan telur goreng.", price: "Rp 34.545", from: 34545, series: "New Launch", category: "Makanan", page: 15, badge: "Baru" },
  { name: "Salted Egg Chicken", desc: "Ayam crispy dengan saus telur asin creamy, dipadukan dengan telur goreng.", price: "Rp 38.182", from: 38182, series: "New Launch", category: "Makanan", page: 15, badge: "Baru" },

  // ── Local's Favourite (hal. 16–19) ──
  { name: "Nasi Goreng Rendang", desc: "Nasi goreng dengan rasa pedas gurih dan daging yang empuk.", price: "Rp 36.363", from: 36363, series: "Local's Favourite", category: "Makanan", page: 16 },
  { name: "Nasi Goreng Kampoeng", desc: "Nasi goreng lokal rasa manis dan gurih, ayam goreng, dan telur.", price: "Rp 38.182", from: 38182, series: "Local's Favourite", category: "Makanan", page: 16 },
  { name: "Nasi Goreng Hongkong", desc: "Nasi goreng ala Hong Kong dengan rasa gurih dan smokey.", price: "Rp 30.909", from: 30909, series: "Local's Favourite", category: "Makanan", page: 17 },
  { name: "Nasi Goreng Teri Pedas", desc: "Nasi goreng dengan ikan teri gurih, cabai pedas, dan telur.", price: "Rp 32.727", from: 32727, series: "Local's Favourite", category: "Makanan", page: 17 },
  { name: "Ayam Bakar Nusantara", desc: "Ayam panggang dengan sambal spesial.", price: "Rp 38.182", from: 38182, series: "Local's Favourite", category: "Makanan", page: 18 },
  { name: "Nasi Bumbu Ayam Bakar Taliwang", desc: "Ayam panggang saus taliwang manis-asam-gurih, dipadukan nasi bumbu spesial.", price: "Rp 38.182", from: 38182, series: "Local's Favourite", category: "Makanan", page: 18 },
  { name: "Sop Daging Sapi", desc: "Sup daging sapi dengan wortel, kentang, tomat, dan daun bawang yang gurih.", price: "Rp 38.182", from: 38182, series: "Local's Favourite", category: "Makanan", page: 19 },

  // ── Breakfast (hal. 20 & 21) ──
  { name: "Soto Ayam", desc: "Soto ayam dengan bihun dan kuah kuning yang kaya rasa.", price: "Rp 22.727", from: 22727, series: "Breakfast", category: "Makanan", page: 20 },
  { name: "Bubur Ayam Kuah Kuning", desc: "Bubur lembut dengan ayam suwir.", price: "Rp 20.090", from: 20090, series: "Breakfast", category: "Makanan", page: 20 },
  { name: "Bubur Daging Sapi", desc: "Bubur lembut dengan daging sapi.", price: "Rp 27.272", from: 27272, series: "Breakfast", category: "Makanan", page: 21 },

  // ── Rice (hal. 28 & 34) ──
  { name: "Nasi Telur Crispy", desc: "Nasi putih dengan topping telur goreng renyah dan saus kari yang kaya rasa.", price: "Rp 20.000", from: 20000, series: "Rice", category: "Makanan", page: 28 },
  { name: "Beef Teriyaki Rice", desc: "Nasi dengan sapi teriyaki dan telur goreng.", price: "Rp 39.091", from: 39091, series: "Rice", category: "Makanan", page: 34 },

  // ── Rice Bowl (hal. 32) ──
  { name: "Chicken Katsu Bowl", desc: "Nasi dengan dada ayam berlapis tepung roti, disajikan dengan salad dan sup.", price: "Rp 30.000", from: 30000, series: "Rice Bowl", category: "Makanan", page: 32 },
  { name: "Chicken Teriyaki", desc: "Nasi dengan ayam teriyaki yang manis dan gurih.", price: "Rp 30.000", from: 30000, series: "Rice Bowl", category: "Makanan", page: 32 },
  { name: "Chicken Karaage Bowl", desc: "Nasi dengan paha ayam marinasi, disajikan dengan salad dan sup.", price: "Rp 30.000", from: 30000, series: "Rice Bowl", category: "Makanan", page: 32 },

  // ── Curry Series (hal. 33) ──
  { name: "Chicken Karaage Curry", desc: "Nasi dengan ayam karaage dipadukan kari ala Jepang.", price: "Rp 35.454", from: 35454, series: "Curry Series", category: "Makanan", page: 33 },
  { name: "Chicken Katsu Curry", desc: "Nasi dengan ayam katsu dipadukan kari ala Jepang.", price: "Rp 35.454", from: 35454, series: "Curry Series", category: "Makanan", page: 33 },

  // ── Salad & Steak (hal. 29) ──
  { name: "Crispy Chicken Steak", desc: "Ayam goreng renyah dengan kentang goreng, salad, dan dua pilihan saus.", price: "Rp 44.545", from: 44545, series: "Salad & Steak", category: "Makanan", page: 29 },
  { name: "Grilled Chicken Steak", desc: "Steak ayam panggang dengan kentang goreng, salad, dan dua pilihan saus.", price: "Rp 44.545", from: 44545, series: "Salad & Steak", category: "Makanan", page: 29 },
  { name: "Haruna Salad", desc: "Selada, kol, jagung, wortel, tomat, telur rebus, dan fillet ayam panggang.", price: "Rp 34.545", from: 34545, series: "Salad & Steak", category: "Makanan", page: 29 },

  // ── Pasta (hal. 30 & 31) ──
  { name: "Beef Bolognese", desc: "Pasta dengan saus tomat dan daging sapi.", price: "Rp 30.000", from: 30000, series: "Pasta", category: "Makanan", page: 30 },
  { name: "Aglio Olio", desc: "Pasta dengan bawang putih, jamur, dan smoke beef.", price: "Rp 30.000", from: 30000, series: "Pasta", category: "Makanan", page: 30 },
  { name: "Creamy Carbonara", desc: "Fettuccine dengan saus krim, keju, jamur, dan smoke beef.", price: "Rp 36.364", from: 36364, series: "Pasta", category: "Makanan", page: 31 },

  // ── Others (hal. 36) ──
  { name: "Mie Dower", desc: "Mie goreng pedas gurih dengan topping sosis dan telur mata sapi.", price: "Rp 22.727", from: 22727, series: "Others", category: "Makanan", page: 36 },
  { name: "Mie Nyemek", desc: "Mie dengan saus pedas dan topping sosis.", price: "Rp 22.727", from: 22727, series: "Others", category: "Makanan", page: 36 },
  { name: "Nasi Gila", desc: "Nasi pedas dengan topping campuran telur, sosis, dan kol.", price: "Rp 21.818", from: 21818, series: "Others", category: "Makanan", page: 36 },

  // ── Snacks (hal. 22–25) ──
  { name: "French Fries", desc: "Kentang goreng dengan rasa truffle.", price: "Rp 21.818", from: 21818, series: "Snacks", category: "Camilan", page: 22 },
  { name: "Cassava Balado", desc: "Singkong goreng renyah dengan taburan bumbu balado pedas.", price: "Rp 22.727", from: 22727, series: "Snacks", category: "Camilan", page: 22 },
  { name: "Sate Taichan", desc: "Sate ayam marinasi dipanggang dengan bumbu khas.", price: "Rp 28.182", from: 28182, series: "Snacks", category: "Camilan", page: 23 },
  { name: "Tahu Cabe Garam", desc: "Tahu goreng renyah dengan bumbu salted chili yang gurih dan pedas.", price: "Rp 22.727", from: 22727, series: "Snacks", category: "Camilan", page: 24 },
  { name: "Chicken Spring Roll", desc: "Lumpia goreng isi ayam gurih dan sayuran segar.", price: "Rp 20.000", from: 20000, series: "Snacks", category: "Camilan", page: 24 },
  { name: "Pisang Goreng Keju", desc: "Pisang goreng renyah, dalam lembut manis, taburan keju.", price: "Rp 22.727", from: 22727, series: "Snacks", category: "Camilan", page: 25 },
  { name: "Onion Ring", desc: "Bawang bombai goreng renyah berbalut tepung.", price: "Rp 24.545", from: 24545, series: "Snacks", category: "Camilan", page: 25 },

  // ── Toast (hal. 26 & 27) ──
  { name: "Vanilla Toast", desc: "Roti lembut, es krim vanilla, dan keju.", price: "Rp 24.545", from: 24545, series: "Toast", category: "Camilan", page: 26 },
  { name: "Strawberry Toast", desc: "Roti lembut dengan topping es krim stroberi.", price: "Rp 24.545", from: 24545, series: "Toast", category: "Camilan", page: 26 },
  { name: "Choco Crunchy Toast", desc: "Roti panggang lembut dengan cokelat yang renyah.", price: "Rp 24.545", from: 24545, series: "Toast", category: "Camilan", page: 27 },
  { name: "Keju Susu Toast", desc: "Roti panggang lembut dengan topping keju dan susu.", price: "Rp 20.000", from: 20000, series: "Toast", category: "Camilan", page: 27 },

  // ── Chicken Wing (hal. 35) ──
  { name: "Chicken Wing", desc: "Sayap ayam goreng renyah yang disajikan dengan saus.", price: "Rp 31.818", from: 31818, series: "Chicken Wing", category: "Camilan", page: 35 },
  { name: "Spicy Chicken Wing", desc: "Sayap ayam goreng renyah dilumuri saus pedas.", price: "Rp 34.545", from: 34545, series: "Chicken Wing", category: "Camilan", page: 35 },

  // ── Kids Meal (hal. 37) ──
  { name: "Crunchy Chick Meal", desc: "Menu anak: ayam goreng renyah, nasi berbumbu, sayuran segar, dan cream soup.", price: "Rp 44.545", from: 44545, series: "Kids Meal", category: "Kids", page: 37 },
  { name: "Beef Buddy Meal", desc: "Menu anak: burger daging sapi, nasi berbumbu, dan sayuran segar.", price: "Rp 44.545", from: 44545, series: "Kids Meal", category: "Kids", page: 37 },
]

/** Kategori untuk tab filter di halaman menu (urutan tampil). */
export const MENU_CATEGORIES: { label: string; value: MenuCategory | "Semua" }[] = [
  { label: "Semua", value: "Semua" },
  { label: "Signature", value: "Signature" },
  { label: "Coffee", value: "Coffee" },
  { label: "Non-Coffee", value: "Non-Coffee" },
  { label: "Makanan", value: "Makanan" },
  { label: "Camilan", value: "Camilan" },
  { label: "Kids Meal", value: "Kids" },
]

/** Halaman buku menu untuk viewer flipbook (urut). */
export const MENU_BOOK_PAGES: { src: string; label: string }[] = [
  { src: "/menu-book/cover.jpg", label: "Sampul" },
  { src: "/menu-book/opening-1.jpg", label: "Pembuka" },
  ...Array.from({ length: 37 }, (_, i) => ({
    src: `/menu-book/page-${i + 1}.jpg`,
    label: `Halaman ${i + 1}`,
  })),
  { src: "/menu-book/closing.jpg", label: "Our Commitment" },
]

/** Index halaman buku (di MENU_BOOK_PAGES) untuk nomor halaman menu tertentu. */
export function bookPageIndex(page: number): number {
  // cover(0) + opening(1) + page-n di posisi (n + 1)
  return page + 1
}

export function getDisplayPrice(item: MenuItem): string {
  if (item.price) return item.price
  if (item.variants && item.variants.length > 0) return item.variants[0].price
  return ""
}
