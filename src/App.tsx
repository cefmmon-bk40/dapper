import { useEffect, useMemo, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  DAPPER_PRODUCTS,
  SHOP_THE_LOOK_IDS,
  type DapperProduct,
  type ProductColor,
} from './data/products';
import { TRANSLATIONS, type Language } from './data/translations';
import { Header, type NavFilter } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { TrustStrip } from './components/TrustStrip';
import { ShopTheLook } from './components/ShopTheLook';
import { CustomerReviews } from './components/CustomerReviews';
import { BoutiqueMapSection } from './components/BoutiqueMapSection';
import { ExpressCheckoutDrawer } from './components/ExpressCheckoutDrawer';
import { BagDrawer, type BagItem } from './components/BagDrawer';
import { OrderReceiptModal } from './components/OrderReceiptModal';
import { Footer } from './components/Footer';
import type { OrderSubmissionResult } from './utils/orderSubmission';

export default function App() {
  const [lang, setLang] = useState<Language>('fr');
  const [activeFilter, setActiveFilter] = useState<NavFilter>('all');

  // Product Detail & Express Checkout Drawer State
  const [drawerProduct, setDrawerProduct] = useState<DapperProduct | null>(null);
  const [drawerColor, setDrawerColor] = useState<ProductColor | undefined>(
    undefined
  );
  const [drawerSize, setDrawerSize] = useState<string | undefined>(undefined);

  // Shopping Bag State
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [isLookBundle, setIsLookBundle] = useState(false);

  // Order Confirmation Receipt State
  const [receiptResult, setReceiptResult] =
    useState<OrderSubmissionResult | null>(null);

  const copy = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'all') return DAPPER_PRODUCTS;
    if (activeFilter === 'new') {
      return DAPPER_PRODUCTS.filter((p) => p.isNewArrival);
    }
    return DAPPER_PRODUCTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const filterTabs: { id: NavFilter; label: string }[] = [
    { id: 'all', label: copy.catalog.filterAll },
    { id: 'new', label: copy.nav.newArrivals },
    { id: 'manteaux', label: copy.nav.outerwear },
    { id: 'maille', label: copy.nav.knitwear },
    { id: 'pantalons', label: copy.nav.trousers },
    { id: 'accessoires', label: copy.nav.accessories },
  ];

  const handleOpenProduct = (
    product: DapperProduct,
    color?: ProductColor,
    size?: string
  ) => {
    setDrawerProduct(product);
    setDrawerColor(color || product.colors[0]);
    setDrawerSize(size || (product.sizes.includes('M') ? 'M' : product.sizes[0]));
  };

  const handleAddToBag = (
    product: DapperProduct,
    color: ProductColor,
    size: string,
    quantity: number
  ) => {
    const key = `${product.id}-${color.id}-${size}`;
    setIsLookBundle(false);
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { key, product, color, size, quantity }];
    });
  };

  const handleOrderCompleteLook = (products: DapperProduct[]) => {
    const lookItems: BagItem[] = products.map((product) => {
      const color = product.colors[0];
      const size = product.sizes.includes('L') ? 'L' : product.sizes[0];
      return {
        key: `${product.id}-${color.id}-${size}`,
        product,
        color,
        size,
        quantity: 1,
      };
    });
    setBagItems(lookItems);
    setIsLookBundle(true);
    setBagOpen(true);
  };

  const handleUpdateBagQty = (key: string, delta: number) => {
    setBagItems((prev) => {
      const next = prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0);
      const hasAllLookItems = SHOP_THE_LOOK_IDS.every((id) =>
        next.some((item) => item.product.id === id)
      );
      if (!hasAllLookItems) setIsLookBundle(false);
      return next;
    });
  };

  const handleRemoveBagItem = (key: string) => {
    setIsLookBundle(false);
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleOrderSuccess = (result: OrderSubmissionResult) => {
    setDrawerProduct(null);
    setBagOpen(false);
    setIsLookBundle(false);
    setReceiptResult(result);
  };

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);
  const anyOverlayOpen = Boolean(drawerProduct || bagOpen || receiptResult);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#181818]">
      <Header
        lang={lang}
        copy={copy}
        onToggleLang={() => setLang((prev) => (prev === 'fr' ? 'ar' : 'fr'))}
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        activeFilter={activeFilter}
        onSelectNavFilter={setActiveFilter}
      />

      <main className="flex-1">
        <Hero
          copy={copy}
          lang={lang}
          onExploreCatalog={() => {
            document
              .getElementById('collection')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
          onExploreLook={() => {
            document
              .getElementById('lookbook')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Capsule Collection Grid */}
        <section
          id="collection"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20"
        >
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-8 border-b border-[#E6E0D6]">
            <div className="max-w-md">
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#181818]">
                {copy.catalog.sectionTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#6E665F]">
                {copy.catalog.sectionSubtitle}
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label={copy.catalog.sectionTitle}
              className="flex flex-wrap lg:flex-nowrap items-center gap-2 shrink-0"
            >
              {filterTabs.map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3 py-2 text-xs font-medium tracking-wide border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#181818] text-[#F8F6F1] border-[#181818]'
                        : 'bg-white text-[#6E665F] border-[#E6E0D6] hover:text-[#181818] hover:border-[#181818]/40'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                lang={lang}
                copy={copy}
                onSelectProduct={handleOpenProduct}
              />
            ))}
          </div>
        </section>

        <TrustStrip copy={copy} />

        <ShopTheLook
          lang={lang}
          copy={copy}
          onInspectProduct={(p) => handleOpenProduct(p)}
          onOrderCompleteLook={handleOrderCompleteLook}
        />

        <CustomerReviews copy={copy} />

        <BoutiqueMapSection copy={copy} />
      </main>

      <Footer copy={copy} />

      {/* Subtle Floating WhatsApp Sizing Help Button */}
      {!anyOverlayOpen && (
        <a
          href="https://wa.me/213550000000?text=Bonjour%20DAPPER%20Alg%C3%A9rie%2C%20j%E2%80%99ai%20une%20question%20sur%20une%20taille."
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.footer.whatsappHelpLabel}
          title={copy.footer.whatsappHelpLabel}
          className="fixed bottom-5 end-5 z-30 inline-flex items-center gap-2 px-3.5 py-2.5 bg-[#181818] text-[#F8F6F1] border border-[#B08D57]/60 shadow-lg hover:bg-[#2C2824] transition-colors text-xs font-medium"
        >
          <MessageCircle className="w-4 h-4 text-[#D8B882] shrink-0" />
          <span className="hidden sm:inline">{copy.footer.whatsappHelpLabel}</span>
        </a>
      )}

      <ExpressCheckoutDrawer
        product={drawerProduct}
        initialColor={drawerColor}
        initialSize={drawerSize}
        lang={lang}
        copy={copy}
        onClose={() => setDrawerProduct(null)}
        onAddToBag={handleAddToBag}
        onOrderSuccess={handleOrderSuccess}
      />

      <BagDrawer
        isOpen={bagOpen}
        items={bagItems}
        isLookBundle={isLookBundle}
        lang={lang}
        copy={copy}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateBagQty}
        onRemoveItem={handleRemoveBagItem}
        onClearBag={() => {
          setBagItems([]);
          setIsLookBundle(false);
        }}
        onOrderSuccess={handleOrderSuccess}
      />

      <OrderReceiptModal
        result={receiptResult}
        lang={lang}
        copy={copy}
        onClose={() => setReceiptResult(null)}
      />
    </div>
  );
}
