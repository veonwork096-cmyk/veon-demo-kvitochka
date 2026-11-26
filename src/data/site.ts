// All facts come from veon/client.json (ids in comments) and audit/screens (card names and prices, 26.11.2026).
import heartBox from "../assets/bouquets/heart-box.jpg";
import greatMix from "../assets/bouquets/great-mix.jpg";
import misty from "../assets/bouquets/misty.jpg";
import daisyBox from "../assets/bouquets/daisy-box.jpg";
import duet from "../assets/bouquets/duet.jpg";
import basket from "../assets/bouquets/basket.jpg";
import hatbox from "../assets/bouquets/hatbox.jpg";
import heart101 from "../assets/bouquets/heart101.jpg";
import rosesHatbox from "../assets/bouquets/roses-hatbox-photo.jpg";
import type { ImageMetadata } from "astro";

export const FUTURE = "Розділ у розробці";

export const contacts = {
  phoneMain: { label: "+38 098 994 67 00", href: "tel:+380989946700" },
  phones: [
    { label: "+38 098 994 67 00", href: "tel:+380989946700" },
    { label: "+38 050 154 60 44", href: "tel:+380501546044" },
    { label: "+38 063 719 55 44", href: "tel:+380637195544" },
  ],
  messengerMain: "+380989946700",
  messengerAlt: { label: "+38 067 164 80 24", number: "380671648024" },
  viber: "viber://chat?number=%2B380989946700",
  viberAlt: "viber://chat?number=%2B380671648024",
  whatsapp: "https://wa.me/380989946700",
  whatsappAlt: "https://wa.me/380671648024",
  telegram: "https://t.me/Kvitochka_kyiv_flower_delivery",
  email: "admin@kvitochka.ua",
  address: "Київ, вул. Братська, 5",
};

export const socials = [
  { name: "Instagram", handle: "kvitochka.kyiv", href: "https://www.instagram.com/kvitochka.kyiv/" },
  { name: "Facebook", handle: "kvitochka.kiev", href: "https://www.facebook.com/kvitochka.kiev/" },
  { name: "YouTube", handle: "@kvitochka6380", href: "https://www.youtube.com/@kvitochka6380" },
];

export const nav = [
  { href: "#catalog", label: "Букети", rec: "R-101" },
  { href: "#delivery", label: "Доставка" },
  { href: "#service", label: "Як замовити" },
  { href: "#about", label: "Про нас" },
  { href: "#contacts", label: "Контакти" },
];

export type Category = "roses" | "r101" | "boxes" | "baskets" | "mixed";

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "Усі" },
  { id: "roses", label: "Троянди" },
  { id: "r101", label: "101 троянда" },
  { id: "boxes", label: "Коробки" },
  { id: "baskets", label: "Кошики" },
  { id: "mixed", label: "Півонії і збірні" },
];

export interface Bouquet {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  image: ImageMetadata;
  alt: string;
  cats: Category[];
  video: boolean;
  big?: boolean;
  /** object-position for the 4:5 crop of a square photo */
  focus?: string;
}

// Order, names, prices: audit/screens/uk-desktop-fold.png, uk-desktop-scroll-1.jpg (C-004, C-005). Photos: the client's own product photos.
export const bouquets: Bouquet[] = [
  { id: "heart-box", name: "Серце з червоних троянд в коробці", price: 1775, image: heartBox, alt: "Серце з червоних троянд у білій коробці Kvitochka", cats: ["roses", "boxes"], video: true },
  { id: "great-mix", name: "Великий збірний «Дуже Гарний Букет»", price: 2790, oldPrice: 3300, image: greatMix, alt: "Великий збірний букет з кущовими трояндами і хризантемами в руках", cats: ["mixed"], video: true },
  { id: "misty", name: "11 кущових піоноподібних роз Misty Bubbles", price: 1975, image: misty, alt: "Букет з 11 рожевих кущових піоноподібних троянд Misty Bubbles", cats: ["roses"], video: true },
  { id: "daisy-box", name: "Велика шляпна коробка з ромашками", price: 2290, oldPrice: 2990, image: daisyBox, alt: "Велика капелюшна коробка з білими ромашками в руках", cats: ["boxes"], video: true },
  { id: "heart101", name: "Серце зі 101 троянди", price: 6795, oldPrice: 7795, image: heart101, alt: "Серце зі 101 червоної троянди в обрамленні білих троянд", cats: ["roses", "r101"], video: true, big: true },
  { id: "duet", name: "Букет троянд «Дует»", price: 1990, oldPrice: 2395, image: duet, alt: "Букет білих і рожевих троянд «Дует» у рожевій упаковці", cats: ["roses"], video: false },
  { id: "basket", name: "Квітковий кошик «Магічний бузковий»", price: 4990, oldPrice: 5990, image: basket, alt: "Плетений кошик з бузковими і рожевими квітами", cats: ["baskets"], video: true },
  { id: "hatbox", name: "Барвистий букет у капелюшній коробці", price: 2290, oldPrice: 2990, image: hatbox, alt: "Барвисті троянди в рожевій капелюшній коробці з червоною стрічкою", cats: ["boxes", "mixed"], video: true },
];

// A client photo that is not among the catalog cards (product name unknown, so the alt is descriptive only).
export const aboutImage = rosesHatbox;

// C-019 (delivery prices), company.contacts.hours.
export const deliveryRows = [
  { what: "Доставка в інтервал 90 хвилин", price: 150 },
  { what: "Доставка в інтервал 20 хвилин", price: 250 },
  { what: "Термінова доставка за 1–2 години", price: 250 },
  { what: "Передмістя, понад 15 км", price: 290 },
  { what: "Область, до 30 км", price: 790 },
];

export const formatPrice = (n: number) => n.toLocaleString("uk-UA").replace(/ |\s/g, " ");

export const discount = (b: Bouquet) => (b.oldPrice ? Math.round((1 - b.price / b.oldPrice) * 100) : 0);
