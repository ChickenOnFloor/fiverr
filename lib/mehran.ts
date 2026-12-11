// Names, prices, descriptions and photo filenames as listed on mehranicecream.com on 11 December 2026.
// Photos load from the shop's own image host. Replace this file with the shop's CMS or API for production.

export const IMG = 'https://assets.indolj.io/upload/'

export type Item = { id: string; name: string; price: number; was?: number; from?: boolean; note?: string; img: string }
export type Category = { id: string; name: string; items: Item[] }

type Row = [name: string, price: number, img: string, extra?: { was?: number; from?: boolean; note?: string }]

const cat = (id: string, name: string, rows: Row[]): Category => ({
  id,
  name,
  items: rows.map(([n, price, img, extra]) => ({ id: `${id}:${n}`, name: n, price, img, ...extra })),
})

// A whole group that shares one price.
const same = (price: number, extra: { was?: number; from?: boolean }, list: [string, string][]): Row[] =>
  list.map(([n, img]) => [n, price, img, extra])

export const MENU: Category[] = [
  cat('classic', 'Classic Ice Cream', same(250, { from: true }, [
    ['Pistachio', '1708584648-PISTACHIO-ICE-CREAM_11zon.jpg'],
    ['Pineapple', '1708584639-PINEAPPLE_11zon.jpg'],
    ['Vanilla White', '1708584630-VANILLA-WHITE_11zon.jpg'],
    ['Mango Tango', '1708584619-MANGO-TANGO_11zon.jpg'],
    ['Bounty', '1708584608-BOUNTY_11zon.jpg'],
    ['Cheeku', '1708584455-CHEEKU_11zon.jpg'],
    ['Chocolate Chips', '1708584445-CHOCOLATE_11zon.jpg'],
    ['Coffee Classic', '1708584432-COFFEE-CLASSIC_11zon.jpg'],
    ['King Kulfa', '1708584422-KING-KULFA_11zon.jpg'],
    ['Peach', '1708584412-PEACH-CLASSIC_11zon.jpg'],
    ['Blueberry (Ripple)', '1708584402-BLUEBERRY-RIPPLE_11zon.jpg'],
    ['Strawberry (Ripple)', '1708584248-STRAWBERRY%20CLASSIC_11zon.jpg'],
    ['Roasted Almond', '1708584222-ROASTED-ALMONDS_11zon.jpg'],
    ['Sugar Free', '1708584211-SUGAR-FREE_11zon.jpg'],
    ['Orange', '1708584201-ORANGE_11zon.jpg'],
    ['Caramel Crunch', '1708584094-CARAMEL-CRUNCH_11zon.jpg'],
    ['Cadbury Chocolate', '1708584085-CADBURY-CHOCOLATE_11zon.jpg'],
    ['Tutti Frutti', '1708336572-WhatsApp%20Image%202024-02-19%20at%202.49.52%20PM%20(1).jpeg'],
  ])),
  cat('gelato', 'Gelato', same(290, { from: true }, [
    ['Belgium Chocolate', '1732777200-Belgian-chocolate-ice-cream.jpg'],
    ['Espresso Mocha', '1732777487-espresso-mocha-ice-cream.jpg'],
    ['Roasted Kaju', '1708585267-ROASTED-KAJU_11zon.jpg'],
    ['Chocolate Peanut Butter', '1708585256-CHOCOLATE-PEANUT-BUTTER_11zon.jpg'],
    ['Chocolate Brownie', '1708336632-WhatsApp%20Image%202024-02-19%20at%202.49.52%20PM%20(2).jpeg'],
    ['Black Currant', '1708585240-BLACK-CURRENT_11zon.jpg'],
    ['Royal Kulfa', '1708585230-ROYAL-KULFA_11zon.jpg'],
    ['Strawberry Cheesecake', '1708584967-STRAWBERRY-CHEESECAKE_11zon.jpg'],
    ['Cookies N Cream', '1708584958-COOKIES-AND-CREAM_11zon.jpg'],
    ['Butter Scotch', '1708584949-BUTTER-SCOTCH_11zon.jpg'],
    ['French Vanilla', '1708584930-FRENCH-VANILLA_11zon.jpg'],
  ])),
  cat('specials', 'Mehran Specials', [
    ['Mehran Special (Signature)', 694, '1751437881-WhatsApp%20Image%202025-07-02%20at%203.48.48%20AM.jpeg', { was: 780, note: 'Pistachio hazelnut, Lotus, KitKat, Oreo and more.' }],
    ['Special Falooda', 449, '1685431542-falooda.webp', { note: 'Scoop of ice cream, falooda sev, real fruit topping and dry fruits.' }],
    ['Kulfi Malai Falooda', 295, '1708586056-KULFI-MALAI-FALOODA_11zon.jpg', { note: 'Kulfi, falooda sev and dry fruit topping.' }],
    ['Ice Lava', 449, '1751629057-WhatsApp%20Image%202025-07-04%20at%2012.49.27%20AM.jpeg', { note: 'Fresh molten lava cake with a scoop of ice cream.' }],
    ['Lotus Fantasy', 599, '1748505192-WhatsApp%20Image%202025-05-29%20at%2012.06.45%20PM.jpeg'],
    ['Pistachio Hazelnut', 694, '1723109287-WhatsApp%20Image%202024-08-07%20at%208.06.59%20PM.jpeg', { was: 780, note: 'Hazelnut chocolate spread, Oreo, crushed pistachio, vanilla scoop.' }],
    ['Mehran Special', 449, '1708586147-MEHRAN-SPECIAL_11zon.jpg', { note: 'Three scoops, real fruit topping and dry fruits.' }],
    ['Kit Kat Fantasy', 499, '1786464772-KitKat_Fantasy_220KB.jpg'],
    ['Cookies N Cream Fantasy', 449, '1786464543-IMG_5109.png'],
    ['Crunch Kulfi', 240, '1708586084-KULFI_11zon.jpg'],
    ['Pista Kulfi', 240, '1708583685-PISTA-KULFI_11zon.jpg'],
  ]),
  cat('deals', 'Bucket Deals', [
    ['Bucket Deal 01', 800, '1772873724-WhatsAppImage2026-03-06at9.14.08PM.jpeg', { was: 1000, note: '1 litre bucket.' }],
    ['Bucket Deal 02', 1500, '1772873740-WhatsAppImage2026-03-06at9.14.08PM1.jpeg', { was: 1900, note: '2.5 litre bucket.' }],
    ['Bucket Deal 03', 2099, '1772873780-WhatsAppImage2026-03-06at9.14.09PM_11zon.jpeg', { was: 2850, note: '3 buckets of 1 litre gelato with 10 cone shells.' }],
    ['Bucket Deal 04', 4960, '1772873787-WhatsAppImage2026-03-06at9.14.07PM_11zon.jpeg', { was: 8000, note: '10 litre bucket.' }],
    ['Wow Deal', 595, '1788746466-IMG_5619.jpeg', { was: 850 }],
    ['Pack of Six', 1260, '1788746831-IMG_5622.jpeg', { was: 1800, note: 'Six soft, freshly made donuts.' }],
  ]),
  cat('cakes', 'Ice Cream Cakes', [
    ['Ferrero Rocher', 2295, '1787343093-more_cake_2_250kb_exact.jpg', { was: 2700 }],
    ['Lotus Ice Cream Cake', 2250, '1787342359-cake_9_250kb.jpg', { was: 3000 }],
    ['Kit-Kat', 1845, '1787342518-cake_4_250kb.jpg', { was: 2250 }],
    ['Mars', 1845, '1787342499-cake_2_250kb.jpg', { was: 2250 }],
    ['Red Velvet', 1845, '1787342483-cake_1_250kb.jpg', { was: 2250 }],
    ['Strawberry', 1845, '1787342456-cake_8_250kb.jpg', { was: 2250 }],
    ['Oreo', 1845, '1787342435-cake_6_250kb.jpg', { was: 2250 }],
    ['Belgian Chocolate', 1997, '1787342421-cake_5_250kb.jpg', { was: 2350 }],
    ['Snickers', 1845, '1787342404-cake_3_250kb.jpg', { was: 2250 }],
    ['Pineapple', 1845, '1787343114-more_cake_1_250kb_exact.jpg', { was: 2250 }],
    ['Chocolate', 1845, '1787343104-more_cake_4_250kb_exact.jpg', { was: 2250 }],
  ]),
  cat('rolls', 'Swiss Rolls', same(399, { from: true }, [
    ['Bounty', '1787083476-image_2_under_250kb.jpg'],
    ['Ferrero Rocher', '1787083180-image_4_under_250kb.jpg'],
    ['Kit-Kat', '1787083627-image_5_under_250kb.jpg'],
    ['Chocolate Peanut Butter', '1787083544-image_8_under_250kb.jpg'],
    ['French Vanilla', '1787083679-image_6_under_250kb.jpg'],
    ['Belgian Chocolate', '1787083802-image_7_under_250kb.jpg'],
    ['Strawberry Cheesecake', '1787083305-image_1_under_250kb.jpg'],
    ['Oreo', '1787083862-image_3_under_250kb.jpg'],
  ])),
  cat('waffles', 'Waffles', [
    ["Mehran's Special Waffles", 749, '1751437911-WhatsApp%20Image%202025-07-02%20at%203.50.36%20AM.jpeg', { note: 'Hazelnut chocolate spread, ice cream, wafer and chocolate syrup.' }],
    ['Kit-Kat', 749, '1751437969-WhatsApp%20Image%202025-07-02%20at%203.52.28%20AM.jpeg', { from: true, note: 'Hazelnut chocolate spread, KitKat and chocolate syrup.' }],
    ['Chocolate Heaven', 699, '1754897770-WhatsApp%20Image%202025-08-10%20at%2010.34.23%20PM.jpeg', { from: true, note: 'Hazelnut chocolate spread, Oreo and chocolate syrup.' }],
    ['Double Dose Fudge', 699, '1751437934-WhatsApp%20Image%202025-07-02%20at%203.52.03%20AM.jpeg', { from: true, note: 'Chocolate spread, fudge brownie and chocolate syrup.' }],
    ['Lotus Waffle', 749, '1754897804-WhatsApp%20Image%202025-08-10%20at%2010.36.10%20PM.jpeg', { from: true, note: 'Hazelnut chocolate spread, Lotus biscuit and caramel syrup.' }],
    ['Matilda', 699, '1787811926-WhatsAppImage2026-08-26at11.34.19AM.jpeg', { from: true }],
  ]),
  cat('coldplate', 'Cold Plate', same(599, { was: 705 }, [
    ['Almond Delight', '1785583093-IMG_4918.jpeg'],
    ['Peach Malba', '1785583160-IMG_4919.jpeg'],
    ['Lotus', '1785583005-IMG_4917.jpeg'],
    ['Ferrero Rocher', '1785583232-IMG_4920.jpeg'],
    ['Kit-Kat', '1785583464-IMG_4922.jpeg'],
    ['Oreo Burst', '1785583740-IMG_4923.jpeg'],
    ['Strawberries N Cream', '1785583635-IMG_4924.jpeg'],
  ])),
  cat('shakes', 'Shakes', [
    ['Lotus Shake', 549, '1732777549-Lotus-shake.jpg'],
    ['Salted Caramel', 460, '1732778236-Salted-caramel-shake.jpg'],
    ['Strawbereo Shake', 460, '1732778273-Strawbereo-shake.jpg'],
    ['Kit-Kat', 449, '1708334923-WhatsApp%20Image%20(4).jpeg'],
    ['Oreo', 449, '1691823887-15.jpg'],
    ['Pina Colada', 480, '1708336368-WhatsApp%20Image%202024-02-19%20at%202.44.29%20PM.jpeg'],
    ['Snickers', 449, '1708585852-SNICKERS_11zon.jpg'],
    ['Chocolate Hazelnut', 449, '1708583773-CHOCOLATE-HAZELNUT_11zon.jpg'],
    ['Blueberry', 449, '1708585862-BLURBERRY_11zon.jpg'],
    ['Chocolate Peanut Butter', 449, '1708585873-CHOCOLATE-PEANUT-BUTTER_11zon%20(1).jpg'],
    ['Pineapple', 449, '1708585882-PINEAPPLE-SHAKE_11zon.jpg'],
    ['Chocolate', 449, '1708585891-CHOCOLATE-SHAKE_11zon.jpg'],
    ['Banana Dates', 449, '1708583761-BANANA-DATES_11zon.jpg'],
    ['Strawberry', 449, '1708335088-New%20Arrival%20(2).jpeg'],
    ['Banana', 449, '1708585900-BANANA-SHAKE_11zon.jpg'],
    ['Cold Coffee', 449, '1708585916-COLD-COFFEE_11zon.jpg'],
    ['Mango', 449, '1708335822-New%20Arrival%20(19).jpeg'],
    ['Pista', 449, '1691824942-17.jpg'],
  ]),
  cat('donuts', 'Wow Nut Donuts', same(262, { was: 350, from: true }, [
    ['Plain Glazed', '1761737006-Plain%20glazed.jpeg'],
    ['Chocolate', '1761980393-chocolate%20donut.jpeg'],
    ['Oreo', '1761737055-Oreo.jpeg'],
    ['Lotus', '1761737083-Lotus.jpeg'],
    ['Red Velvet', '1761889761-red.jpeg'],
    ['Stuffed Nutella', '1761737145-Stuffed%20Nutella.jpeg'],
    ['Stuffed Vanilla Custard', '1761889716-vanilla.jpeg'],
    ['Stuffed Blueberry', '1761889795-blueberry.jpeg'],
    ['Stuffed Strawberry', '1761737179-Stuffed%20strawberry.jpeg'],
    ['Novita', '1761832309-novita.jpeg'],
  ])),
  cat('hot', 'Hot Coffee', same(493, { was: 675 }, [
    ['Cappuccino', '1761833170-capicino.jpeg'],
    ['Spanish Latte', '1761833240-cafe%20latte.jpeg'],
    ['Coffee Latte', '1761833122-cafe%20latte.jpeg'],
    ['Coffee Mocha', '1761833321-capicino.jpeg'],
    ['Flat White', '1761833307-capicino.jpeg'],
    ['Cortado', '1761833379-hot%20coffee.jpeg'],
    ['White Chocolate Mocha', '1761834718-capicino.jpeg'],
    ['Hot Chocolate', '1761833394-hot%20coffee.jpeg'],
  ])),
  cat('cold', 'Iced Coffee', same(493, { was: 675 }, [
    ['Iced Latte', '1763202958-Iced-latte--2--Iced-Spanish-latte.jpeg'],
    ['Iced Spanish Latte', '1763202968-Iced-latte--2--Iced-Spanish-latte.jpeg'],
    ['Iced Mocha', '1763203022-WhatsApp-Image-2025-11-14-at-6-34-39-PM--1-.jpeg'],
    ['Affogato', '1763202989-Affogato.jpeg'],
    ['Premium Cold Coffee', '1763203088-WhatsApp-Image-2025-11-14-at-6-34-39-PM--1-.jpeg'],
    ['Cold Mocha Coffee', '1763203142-WhatsApp-Image-2025-11-14-at-6-34-40-PM.jpeg'],
    ['Iced Cappuccino', '1763203118-WhatsApp-Image-2025-11-14-at-6-34-39-PM--2-.jpeg'],
    ['Iced White Mocha', '1763203053-WhatsApp-Image-2025-11-14-at-6-34-40-PM--1-.jpeg'],
  ])),
  cat('frappe', 'Frappe & Smoothies', same(496, { was: 680 }, [
    ['Vanilla Frappe', '1784576871-vanilla_frappe_280kb.jpg'],
    ['Mocha Frappe', '1784576361-mocha_frappe_280kb.jpg'],
    ['Caramel Frappe', '1784577070-caramel_frappe_280kb.jpg'],
    ['Strawberry Smoothie', '1784577848-strawberry_smoothie_280kb.jpg'],
    ['Blueberry Smoothie', '1784577896-blueberry_smoothie_280kb.jpg'],
  ])),
  cat('boba', 'Boba Milk Tea', [
    ...same(496, { was: 680 }, [
      ['Blueberry', '1784578732-taro_boba_280kb.jpg'],
      ['Chocolate', '1784578605-chocolate_boba_280kb.jpg'],
      ['Honey Dew', '1784578630-honeydew_boba_280kb.jpg'],
      ['Strawberry', '1784578703-strawberry_boba_280kb.jpg'],
    ]),
    ['Mango', 496, '1784578581-mango_boba_280kb.jpg', { was: 680 }],
  ]),
  cat('sips', 'Fresh Sips', same(299, { was: 352 }, [
    ['Electric Blue', '1708336068-WhatsApp%20Image%202024-02-19%20at%202.38.32%20PM_11zon.jpeg'],
    ['Rose Lemonade', '1686578187-ROSE%20LEMONADE%20FRESH%20SIP.jpg'],
    ['Mojito Classic', '1686637283-MOJITO%20CLASSIC%20FRESH%20SIP.jpg'],
  ])),
  cat('bites', 'Wings & Fries', [
    ['BBQ Hot Wings', 749, '1708336296-WhatsApp%20Image%202024-02-18%20at%204.16.57%20PM.jpeg', { was: 936, note: '8 pieces.' }],
    ['Buffalo Hot Wings', 749, '1708585322-BUFFALO-SAUCE_11zon.jpg', { was: 936, note: '8 pieces.' }],
    ['Potato Wedges', 449, '1751628914-WhatsApp%20Image%202025-07-04%20at%2012.46.02%20AM.jpeg', { was: 528 }],
    ['Assorted Fries', 549, '1751629077-WhatsApp%20Image%202025-07-04%20at%203.06.42%20PM.jpeg', { was: 646 }],
    ['Chicken Loaded Fries', 779, '1708318238-WhatsApp%20Image%202024-02-18%20at%204.07.22%20PM_11zon.jpeg', { was: 950 }],
    ['Deal 01', 799, '1753186135-WhatsApp%20Image%202025-07-22%20at%204.20.39%20PM_11zon.jpeg', { was: 1000, note: 'Chicken loaded fries with a mojito.' }],
    ['Deal 02', 749, '1708583824-DEAL-02_11zon.jpg', { was: 881, note: '8 hot wings and 1 lemonade, any flavour.' }],
    ['Deal 03', 949, '1708583872-DEAL-03_11zon.jpg', { was: 1117, note: '8 hot wings and 2 lemonades, any flavour.' }],
  ]),
]

export const ALL_ITEMS = MENU.flatMap((c) => c.items)
export const find = (id: string) => ALL_ITEMS.find((i) => i.id === id)!
export const rupees = (n: number) => `Rs. ${n.toLocaleString('en-PK')}`

// Contact details are left out on purpose: this is a view-only design preview.
export const SHOP = {
  hours: '4 PM to 2 AM',
  logo: `${IMG}1685364154-logo.webp`,
}
