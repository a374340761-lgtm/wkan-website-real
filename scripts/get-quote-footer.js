// Shared site footer. The layout and Chinese labels follow the Chinese homepage.
(function () {
  'use strict';

  const labels = {
  "en": {
    "careers": "加入我们 / Careers →",
    "cta_primary": "Get Quote",
    "cta_secondary": "View Products",
    "footer_about": "About Us",
    "footer_address": "Niujiaochong, Luchuan County, Yulin, Guangxi, China, 537609",
    "footer_ask_text": "Tell us your product type, size, quantity and printing needs. We will reply within 24 hours.",
    "footer_ask_title": "Ask anything about products or designs…",
    "footer_companyinfo": "Company Info",
    "footer_contact": "Contact",
    "footer_contact_brand_primary": "WaiKwan — Custom canopy tents, beach flags & display systems",
    "footer_contact_brand_secondary": "Guangxi WaiKwan Tent Manufacturing Co., Ltd · Since 2010",
    "footer_contactus": "Contact Us",
    "footer_copyright": "© 2026 Guangxi WaiKwan Tent Manufacturing Co., Ltd. All Rights Reserved.",
    "footer_findus": "Find Us",
    "footer_follow_us": "Follow Us",
    "footer_legal_link_beach": "Beach Flag Supplier",
    "footer_legal_link_canopy": "Canopy Tent Manufacturer",
    "footer_legal_link_display": "Display Systems Manufacturer",
    "footer_legal_link_faq": "FAQ",
    "footer_legal_link_guides": "B2B Guides",
    "footer_news": "News",
    "footer_privacy": "Privacy Policy",
    "footer_products": "Products",
    "footer_sitemap": "Site Map",
    "footer_terms": "Terms",
    "footer_whatsapp_support": "WhatsApp",
    "social_facebook": "Facebook",
    "social_instagram": "Instagram",
    "social_linkedin": "LinkedIn",
    "social_tiktok": "TikTok",
    "social_xiaohongshu": "Xiaohongshu"
  },
  "zh": {
    "careers": "加入我们 / Careers →",
    "cta_primary": "获取报价",
    "cta_secondary": "查看产品",
    "footer_about": "关于我们",
    "footer_address": "中国广西壮族自治区玉林市陆川县牛角冲<br/>邮政编码：537609",
    "footer_ask_text": "请告诉我们产品类型、尺寸、数量与印刷需求，我们将在 24 小时内回复。",
    "footer_ask_title": "产品与设计咨询",
    "footer_companyinfo": "公司信息",
    "footer_contact": "联系",
    "footer_contact_brand_primary": "广西伟群帐篷制造有限公司",
    "footer_contact_brand_secondary": "Guangxi WaiKwan Tent Manufacturing Co., Ltd · Since 2010",
    "footer_contactus": "联系我们",
    "footer_copyright": "© 2026 广西伟群帐篷制造有限公司 保留所有权利",
    "footer_findus": "地址",
    "footer_follow_us": "关注我们",
    "footer_legal_link_beach": "沙滩旗供应商",
    "footer_legal_link_canopy": "定制广告帐篷制造商",
    "footer_legal_link_display": "展示系统制造商",
    "footer_legal_link_faq": "常见问题",
    "footer_legal_link_guides": "B2B 指南",
    "footer_news": "新闻资讯",
    "footer_privacy": "隐私政策",
    "footer_products": "产品中心",
    "footer_sitemap": "站点地图",
    "footer_terms": "使用条款",
    "footer_whatsapp_support": "WhatsApp",
    "social_facebook": "Facebook",
    "social_instagram": "Instagram",
    "social_linkedin": "领英",
    "social_tiktok": "TikTok",
    "social_xiaohongshu": "Xiaohongshu"
  },
  "de": {
    "careers": "Begleiten Sie uns / Karriere",
    "cta_primary": "Angebot anfragen",
    "cta_secondary": "Produkte ansehen",
    "footer_about": "Über uns",
    "footer_address": "Niujiaochong, Kreis Luchuan, Yulin, Guangxi, China, 537609",
    "footer_ask_text": "Sagen Sie uns Ihre Produktart, Größe, Menge und Druckanforderungen. Wir werden innerhalb von 24 Stunden antworten.",
    "footer_ask_title": "Fragen Sie nach Produkten oder Designs...",
    "footer_companyinfo": "Unternehmensinformationen",
    "footer_contact": "Kontakt",
    "footer_contact_brand_primary": "WaiKwan — Custom Faltzelte, Beachflags und Displaysysteme",
    "footer_contact_brand_secondary": "Guangxi WaiKwan Tent Manufacturing Co., Ltd · Seit 2010",
    "footer_contactus": "Kontaktieren Sie uns",
    "footer_copyright": "© 2026 Guangxi WaiKwan Tent Manufacturing Co., Ltd. Alle Rechte vorbehalten.",
    "footer_findus": "Finden Sie uns",
    "footer_follow_us": "Folgen Sie uns",
    "footer_legal_link_beach": "Strandflaggenlieferant",
    "footer_legal_link_canopy": "Faltzelt Hersteller",
    "footer_legal_link_display": "Hersteller von Displaysystemen",
    "footer_legal_link_faq": "FAQ",
    "footer_legal_link_guides": "B2B-Leitfaden",
    "footer_news": "Aktuelles",
    "footer_privacy": "Datenschutzerklärung",
    "footer_products": "Produkte",
    "footer_sitemap": "Sitemap",
    "footer_terms": "Geschäftsbedingungen",
    "footer_whatsapp_support": "WhatsApp",
    "social_facebook": "Facebook",
    "social_instagram": "Instagram",
    "social_linkedin": "LinkedIn",
    "social_tiktok": "TikTok",
    "social_xiaohongshu": "Xiaohongshu"
  },
  "es": {
    "careers": "Únete a nosotros / Carreras",
    "cta_primary": "Solicitar presupuesto",
    "cta_secondary": "Ver productos",
    "footer_about": "Sobre nosotros",
    "footer_address": "Niujiaochong, Luchuan County, Yulin, Guangxi, China, 537609",
    "footer_ask_text": "Cuéntanos tu tipo de producto, tamaño, cantidad y necesidades de impresión. Responderemos dentro de 24 horas.",
    "footer_ask_title": "Pregunte cualquier cosa sobre productos o diseños...",
    "footer_companyinfo": "Información de la empresa",
    "footer_contact": "Contacto",
    "footer_contact_brand_primary": "WaiKwan — Tiendas de canopy personalizadas, banderas de playa y sistemas de visualización",
    "footer_contact_brand_secondary": "Guangxi WaiKwan Tent Manufacturing Co., Ltd · Desde 2010",
    "footer_contactus": "Contáctenos",
    "footer_copyright": "© 2026 Guangxi WaiKwan Tent Manufacturing Co., Ltd. All Rights Reserved.",
    "footer_findus": "Encuéntrenos",
    "footer_follow_us": "Síguenos",
    "footer_legal_link_beach": "Bandera de playa proveedor",
    "footer_legal_link_canopy": "Canopy Tent Fabricantes",
    "footer_legal_link_display": "Sistemas de visualización Fabricante",
    "footer_legal_link_faq": "Preguntas frecuentes",
    "footer_legal_link_guides": "Guías B2B",
    "footer_news": "Noticias",
    "footer_privacy": "Política de privacidad",
    "footer_products": "Productos",
    "footer_sitemap": "Mapa del sitio",
    "footer_terms": "Condiciones de uso",
    "footer_whatsapp_support": "WhatsApp",
    "social_facebook": "Facebook",
    "social_instagram": "Instagram",
    "social_linkedin": "LinkedIn",
    "social_tiktok": "TikTok",
    "social_xiaohongshu": "Xiaohongshu"
  },
  "fr": {
    "careers": "Rejoignez-nous / Carrières",
    "cta_primary": "Demander un devis",
    "cta_secondary": "Afficher les produits",
    "footer_about": "À propos",
    "footer_address": "Niujiaochong, comté de Luchuan, Yulin, Guangxi, Chine, 537609",
    "footer_ask_text": "Dites-nous votre type de produit, taille, quantité et besoins d'impression. Nous vous répondrons dans les 24 heures.",
    "footer_ask_title": "Demandez quoi que ce soit sur les produits ou les designs...",
    "footer_companyinfo": "Informations sur l'entreprise",
    "footer_contact": "Contact",
    "footer_contact_brand_primary": "WaiKwan — tentes à baldaquin, drapeaux de plage et systèmes d'affichage personnalisés",
    "footer_contact_brand_secondary": "Guangxi WaiKwan Tent Manufacturing Co., Ltd · Depuis 2010",
    "footer_contactus": "Contactez-nous",
    "footer_copyright": "© 2026 Guangxi WaiKwan Tent Manufacturing Co., Ltd. Tous droits réservés.",
    "footer_findus": "Trouvez-nous",
    "footer_follow_us": "Suivez-nous",
    "footer_legal_link_beach": "Fournisseur du drapeau de plage",
    "footer_legal_link_canopy": "Fabricant de tentes de Canopy",
    "footer_legal_link_display": "Fabricant de systèmes d'affichage",
    "footer_legal_link_faq": "FAQ",
    "footer_legal_link_guides": "B2B Guides",
    "footer_news": "Nouvelles",
    "footer_privacy": "Politique de confidentialité",
    "footer_products": "Produits",
    "footer_sitemap": "Carte du site",
    "footer_terms": "Conditions d’utilisation",
    "footer_whatsapp_support": "WhatsApp",
    "social_facebook": "Facebook",
    "social_instagram": "Instagram",
    "social_linkedin": "LinkedIn",
    "social_tiktok": "TikTok",
    "social_xiaohongshu": "Xiaohongshu"
  },
  "it": {
    "careers": "Unisciti a noi / Carriere",
    "cta_primary": "Richiedi un preventivo",
    "cta_secondary": "Visualizza i prodotti",
    "footer_about": "Chi siamo",
    "footer_address": "Niujiaochong, contea di Luchuan, Yulin, Guangxi, Cina, 537609",
    "footer_ask_text": "Dicci il tuo tipo di prodotto, dimensione, quantità e stampa esigenze. Risponderemo entro 24 ore.",
    "footer_ask_title": "Chiedi qualcosa su prodotti o disegni...",
    "footer_companyinfo": "Informazioni Aziendali",
    "footer_contact": "Contatti",
    "footer_contact_brand_primary": "WaiKwan — tende a baldacchino personalizzate, bandiere da spiaggia e sistemi di visualizzazione",
    "footer_contact_brand_secondary": "Guangxi WaiKwan Tenda Manufacturing Co., Ltd · Dal 2010",
    "footer_contactus": "Contattaci",
    "footer_copyright": "© 2026 Guangxi WaiKwan Tent Manufacturing Co., Ltd. Tutti i diritti riservati.",
    "footer_findus": "Trovateci",
    "footer_follow_us": "Seguici",
    "footer_legal_link_beach": "Bandiera della spiaggia Fornitore",
    "footer_legal_link_canopy": "Tenda a baldacchino produttore",
    "footer_legal_link_display": "Produttori di sistemi di visualizzazione",
    "footer_legal_link_faq": "FAQ",
    "footer_legal_link_guides": "B2B Guides",
    "footer_news": "Notizie",
    "footer_privacy": "Informativa sulla privacy",
    "footer_products": "Prodotti",
    "footer_sitemap": "Mappa del sito",
    "footer_terms": "Condizioni d’uso",
    "footer_whatsapp_support": "WhatsApp",
    "social_facebook": "Facebook",
    "social_instagram": "Instagram Instagram",
    "social_linkedin": "LinkedIn",
    "social_tiktok": "TikTok",
    "social_xiaohongshu": "Xiaohongshu"
  },
  "pt": {
    "careers": "Junte-se a nós / Carreiras",
    "cta_primary": "Solicitar orçamento",
    "cta_secondary": "Ver os Produtos",
    "footer_about": "Sobre nós",
    "footer_address": "Niujiaochong, Luchuan County, Yulin, Guangxi, China, 537609",
    "footer_ask_text": "Diga-nos o seu tipo de produto, tamanho, quantidade e necessidades de impressão. Responderemos dentro de 24 horas.",
    "footer_ask_title": "Pergunte qualquer coisa sobre produtos ou designs...",
    "footer_companyinfo": "Informações da Empresa",
    "footer_contact": "Contato",
    "footer_contact_brand_primary": "WaiKwan — tendas de dossel personalizadas, bandeiras de praia e sistemas de exibição",
    "footer_contact_brand_secondary": "Guangxi WaiKwan Tent Manufacturing Co., Ltd · Desde 2010",
    "footer_contactus": "Contacte-nos",
    "footer_copyright": "© 2026 Guangxi WaiKwan Tent Manufacturing Co., Ltd. Todos os direitos reservados.",
    "footer_findus": "Encontre-nos",
    "footer_follow_us": "Siga-nos",
    "footer_legal_link_beach": "Fornecedor de bandeira de praia",
    "footer_legal_link_canopy": "Fabricante de tendas de dossel",
    "footer_legal_link_display": "Fabricante de sistemas de visualização",
    "footer_legal_link_faq": "FAQ",
    "footer_legal_link_guides": "Guias B2B",
    "footer_news": "Notícias",
    "footer_privacy": "Política de privacidade",
    "footer_products": "Produtos",
    "footer_sitemap": "Mapa do Site",
    "footer_terms": "Termos de uso",
    "footer_whatsapp_support": "WhatsApp",
    "social_facebook": "Facebook",
    "social_instagram": "Instagram",
    "social_linkedin": "LinkedIn",
    "social_tiktok": "TikTok",
    "social_xiaohongshu": "Xiaohongshu"
  },
  "nl": {
    "careers": "Doe mee / Carrière",
    "cta_primary": "Offerte aanvragen",
    "cta_secondary": "Producten bekijken",
    "footer_about": "Over ons",
    "footer_address": "Niujiaochong, Luchuan County, Yulin, Guangxi, China, 537609",
    "footer_ask_text": "Vertel ons uw producttype, grootte, hoeveelheid en afdrukbehoeften. Wij zullen binnen 24 uur antwoorden.",
    "footer_ask_title": "Vraag maar iets over producten of ontwerpen...",
    "footer_companyinfo": "Bedrijfsinformatie",
    "footer_contact": "Contact",
    "footer_contact_brand_primary": "WaiKwan . . Custom canopy tenten, strandvlaggen en weergavesystemen",
    "footer_contact_brand_secondary": "Guangxi WaiKwan Tent Manufacturing Co., Ltd · Sinds 2010",
    "footer_contactus": "Contacteer ons",
    "footer_copyright": "© 2026 Guangxi WaiKwan Tent Manufacturing Co., Ltd. Alle rechten voorbehouden.",
    "footer_findus": "Zoek ons",
    "footer_follow_us": "Volg ons",
    "footer_legal_link_beach": "Beach Flag Leverancier",
    "footer_legal_link_canopy": "Fabrikant van Canopy Tent",
    "footer_legal_link_display": "Fabrikant van beeldschermsystemen",
    "footer_legal_link_faq": "FAQ",
    "footer_legal_link_guides": "B2B-gidsen",
    "footer_news": "Nieuws",
    "footer_privacy": "Privacybeleid",
    "footer_products": "Producten",
    "footer_sitemap": "Sitemap",
    "footer_terms": "Gebruiksvoorwaarden",
    "footer_whatsapp_support": "WhatsApp",
    "social_facebook": "Facebook",
    "social_instagram": "Instagram",
    "social_linkedin": "LinkedIn",
    "social_tiktok": "TikTok",
    "social_xiaohongshu": "Xiaohongshu"
  },
  "ru": {
    "careers": "Присоединяйтесь к нам / Карьера",
    "cta_primary": "Запросить цену",
    "cta_secondary": "Посмотреть продукты",
    "footer_about": "О компании",
    "footer_address": "Нюцзяочонг, округ Лучуань, Юлинь, Гуанси, Китай, 537609",
    "footer_ask_text": "Сообщите нам тип, размер, количество и потребности в печати вашего продукта. Мы ответим в течение 24 часов.",
    "footer_ask_title": "Спросите что-нибудь о продуктах или дизайне…",
    "footer_companyinfo": "Информация о компании",
    "footer_contact": "Контакты",
    "footer_contact_brand_primary": "ВайКван — палатки с навесом, пляжные флаги и системы показов на заказ.",
    "footer_contact_brand_secondary": "Компания по производству палаток Гуанси ВайКван, ООО · С 2010 года.",
    "footer_contactus": "Свяжитесь с нами",
    "footer_copyright": "© 2026 Guangxi WaiKwan Tent Manufacturing Co., Ltd. Все права защищены.",
    "footer_findus": "Найдите нас",
    "footer_follow_us": "Следуйте за нами",
    "footer_legal_link_beach": "Поставщик пляжных флагов",
    "footer_legal_link_canopy": "Производитель палаток с навесом",
    "footer_legal_link_display": "Производитель систем отображения",
    "footer_legal_link_faq": "FAQ",
    "footer_legal_link_guides": "Руководства по B2B",
    "footer_news": "Новости",
    "footer_privacy": "Политика конфиденциальности",
    "footer_products": "Продукция",
    "footer_sitemap": "Карта сайта",
    "footer_terms": "Условия использования",
    "footer_whatsapp_support": "WhatsApp",
    "social_facebook": "Фейсбук",
    "social_instagram": "Инстаграм",
    "social_linkedin": "LinkedIn",
    "social_tiktok": "ТикТок",
    "social_xiaohongshu": "Сяохуншу"
  },
  "sv": {
    "careers": "Följ med oss / Karriär",
    "cta_primary": "Begär offert",
    "cta_secondary": "Visa produkter",
    "footer_about": "Om oss",
    "footer_address": "Niujiaochong, Luchuan, Yulin, Guangxi, Kina, 537609",
    "footer_ask_text": "Berätta för oss din produkttyp, storlek, kvantitet och utskriftsbehov. Vi svarar inom 24 timmar.",
    "footer_ask_title": "Fråga något om produkter eller mönster...",
    "footer_companyinfo": "Företag Info",
    "footer_contact": "Kontakt",
    "footer_contact_brand_primary": "WaiKwan - Anpassade canopy tält, beach flaggor & display system",
    "footer_contact_brand_secondary": "Guangxi WaiKwan Tent Manufacturing Co., Ltd · Sedan 2010",
    "footer_contactus": "Kontakta oss",
    "footer_copyright": "© 2026 Guangxi WaiKwan Tent Manufacturing Co., Ltd. All Rights Reserved.",
    "footer_findus": "Hitta oss",
    "footer_follow_us": "Följ oss",
    "footer_legal_link_beach": "Beach Flag leverantör",
    "footer_legal_link_canopy": "Canopy Tent Tillverkare",
    "footer_legal_link_display": "Display Systems Tillverkare",
    "footer_legal_link_faq": "FAQ",
    "footer_legal_link_guides": "B2B guider",
    "footer_news": "Nyhet",
    "footer_privacy": "Integritetspolicy",
    "footer_products": "Produkter",
    "footer_sitemap": "Site Map",
    "footer_terms": "Användarvillkor",
    "footer_whatsapp_support": "WhatsApp",
    "social_facebook": "Facebook Facebook Facebook",
    "social_instagram": "Instagram Instagram Instagram Instagram",
    "social_linkedin": "LinkedIn",
    "social_tiktok": "TikTok",
    "social_xiaohongshu": "Xiaohongshu"
  },
  "da": {
    "careers": "Job hos os",
    "cta_primary": "Anmod om tilbud",
    "cta_secondary": "Vis produkter",
    "footer_about": "Om os",
    "footer_address": "Niujiaochong, Luchuan, Yulin, Guangxi, Kina, 537609",
    "footer_ask_text": "Fortæl os din produkttype, størrelse, mængde og udskrivning behov. Vi vil svare inden for 24 timer.",
    "footer_ask_title": "Spørg noget om produkter eller design...",
    "footer_companyinfo": "Virksomhedens info",
    "footer_contact": "Kontakt",
    "footer_contact_brand_primary": "WaiKwan - Custom baldakin telte, strand flag & display systemer",
    "footer_contact_brand_secondary": "Guangxi Waikwan Tent Manufacturing Co., Ltd. Siden 2010",
    "footer_contactus": "Kontakt os",
    "footer_copyright": "© 2026 Guangxi Waikwan Tent Manufacturing Co., Ltd. Alle rettigheder forbeholdes.",
    "footer_findus": "Find os",
    "footer_follow_us": "Følg os",
    "footer_legal_link_beach": "Beach Flag Leverandør",
    "footer_legal_link_canopy": "Producent af foldetelte",
    "footer_legal_link_display": "Fremstiller af visningssystemer",
    "footer_legal_link_faq": "FAQ",
    "footer_legal_link_guides": "B2B-guider",
    "footer_news": "Nyheder",
    "footer_privacy": "Privatlivspolitik",
    "footer_products": "Produkter",
    "footer_sitemap": "Sitemap",
    "footer_terms": "Brugsvilkår",
    "footer_whatsapp_support": "WhatsApp",
    "social_facebook": "Facebook",
    "social_instagram": "Instagram",
    "social_linkedin": "LinkedIn",
    "social_tiktok": "TikTok",
    "social_xiaohongshu": "Xiaohongshu"
  }
};

  function ensureFooter() {
    if ([...document.querySelectorAll('meta[http-equiv]')].some(meta =>
      meta.httpEquiv.toLowerCase() === 'refresh' && /url\s*=/i.test(meta.content)
    )) return;

    const locale = location.pathname.split('/')[1];
    const localized = Object.hasOwn(labels, locale);
    const prefix = localized && locale !== 'en' ? '/' + locale : '';
    const text = labels[localized ? locale : 'en'];
    // Careers currently has Chinese and English pages.
    const careersHref = locale === 'zh' ? '/zh/careers.html' : '/careers.html';
    const footer = document.createElement('section');
    footer.className = 'contact-bottom';
    footer.setAttribute('data-shared-footer', '');
    footer.setAttribute('role', 'contentinfo');
    if (localized && locale !== 'zh' && locale !== 'en') {
      footer.setAttribute('data-' + locale + '-static', '');
    }
    footer.innerHTML = `
      <div class="contact-bottom__bg"></div>
      <div class="contact-bottom__inner">
      <div class="contact-bottom__grid">
      <div class="contact-bottom__brand">
      <div class="contact-bottom__brandTitle">${text.footer_contact_brand_primary}</div>
      <div class="contact-bottom__brandSub">${text.footer_contact_brand_secondary}</div>
      </div>
      <div class="contact-bottom__cols">
      <div class="contact-bottom__col">
      <div class="contact-bottom__h">${text.footer_findus}</div>
      <div class="contact-bottom__p">${text.footer_address}</div>
      </div>
      <div class="contact-bottom__col">
      <div class="contact-bottom__h">${text.footer_contact}</div>
      <a class="contact-bottom__link" href="mailto:yishu@waikwantent.com">
                          yishu@waikwantent.com
                      </a>
      <a class="contact-bottom__link" href="https://wa.me/8613824540280" rel="noopener noreferrer" target="_blank">
                          WhatsApp: +86 138 2454 0280
                      </a>
      <div class="contact-bottom__p">
                          WeChat: <span translate="no">massifmyth<br>+86 18378781011</span>
                      </div>
      </div>
      <div class="contact-bottom__col">
      <div class="contact-bottom__h">${text.footer_companyinfo}</div>
      <a class="contact-bottom__link" href="${prefix}/about-us.html">${text.footer_about}</a>
      <a class="contact-bottom__link" href="${prefix}/product-center.html">${text.footer_products}</a>
      <a class="contact-bottom__link" href="${prefix}/news/index.html">${text.footer_news}</a>
      <a class="contact-bottom__link" href="${prefix}/contact-us.html">${text.footer_contactus}</a>
      </div>
      </div>
      </div>
      <div class="contact-bottom__ask">
      <div class="contact-bottom__askTitle">${text.footer_ask_title}</div>
      <div class="contact-bottom__askBox">
      <div class="contact-bottom__askText">${text.footer_ask_text}</div>
      <div class="contact-bottom__askActions">
      <a class="contact-bottom__btn contact-bottom__btn--primary" href="${prefix}/contact-us.html#getQuoteForm">${text.cta_primary}</a>
      <a class="contact-bottom__btn contact-bottom__btn--secondary" href="${prefix}/product-center.html">${text.cta_secondary}</a>
      </div>
      <div class="contact-bottom__askSupport">
      <a class="contact-bottom__whatsapp" href="https://wa.me/8613824540280" rel="noopener noreferrer" target="_blank">${text.footer_whatsapp_support}</a>
      </div>
      </div>
      </div>
      <div class="contact-bottom__social" id="footer-social" tabindex="-1">
      <h3 class="contact-bottom__socialTitle">${text.footer_follow_us}</h3>
      <ul class="contact-bottom__socialLinks">
      <li>
      <a aria-label="${text.social_facebook}" class="contact-bottom__socialLink" href="https://www.facebook.com/share/18UhWtGUB8/?mibextid=wwXIfr" rel="noopener noreferrer" target="_blank">
      <i aria-hidden="true" class="fab fa-facebook-f"></i>
      <span class="contact-bottom__socialLinkLabel">${text.social_facebook}</span>
      </a>
      </li>
      <li>
      <a aria-label="${text.social_linkedin}" class="contact-bottom__socialLink" href="https://www.linkedin.com/in/yishulai-waikwantent/" rel="noopener noreferrer" target="_blank">
      <i aria-hidden="true" class="fab fa-linkedin-in"></i>
      <span class="contact-bottom__socialLinkLabel">${text.social_linkedin}</span>
      </a>
      </li>
      <li>
      <a aria-label="${text.social_instagram}" class="contact-bottom__socialLink" href="https://www.instagram.com/waikwantent?igsh=ZjcxOWJtMjd0ZTh6&amp;utm_source=qr" rel="noopener noreferrer" target="_blank">
      <i aria-hidden="true" class="fab fa-instagram"></i>
      <span class="contact-bottom__socialLinkLabel">${text.social_instagram}</span>
      </a>
      </li>
      <li>
      <a aria-label="${text.social_tiktok}" class="contact-bottom__socialLink" href="https://www.tiktok.com/@yishu.lai?_r=1&amp;_t=ZT-95KvmDSrUyM" rel="noopener noreferrer" target="_blank">
      <i aria-hidden="true" class="fab fa-tiktok"></i>
      <span class="contact-bottom__socialLinkLabel">${text.social_tiktok}</span>
      </a>
      </li>
      <li>
      <a aria-label="${text.social_xiaohongshu}" class="contact-bottom__socialLink" href="https://xhslink.com/m/10kreAeKi3v" rel="noopener noreferrer" target="_blank">
      <span aria-hidden="true" class="wk-social-xhs-icon"><img alt="" decoding="async" height="18" src="/images/social/xiaohongshu-logo-32.png" srcset="/images/social/xiaohongshu-logo-64.png 2x" width="18"/></span>
      <span class="contact-bottom__socialLinkLabel">${text.social_xiaohongshu}</span>
      </a>
      </li>
      </ul>
      </div>
      <div class="contact-bottom__careers" data-careers-entry="1"><a href="${careersHref}">${text.careers}</a></div>
      <div class="contact-bottom__legal">
      <div class="contact-bottom__copy">${text.footer_copyright}</div>
      <div class="contact-bottom__links">
      <a class="contact-bottom__link2" href="${prefix}/faq.html">${text.footer_legal_link_faq}</a>
      <a class="contact-bottom__link2" href="${prefix}/custom-canopy-tent-manufacturer.html">${text.footer_legal_link_canopy}</a>
      <a class="contact-bottom__link2" href="${prefix}/beach-flag-supplier.html">${text.footer_legal_link_beach}</a>
      <a class="contact-bottom__link2" href="${prefix}/portable-display-systems.html">${text.footer_legal_link_display}</a>
      <a class="contact-bottom__link2" href="${prefix}/site-map.html#seo-guides">${text.footer_legal_link_guides}</a>
      <a class="contact-bottom__link2" href="${prefix}/terms.html">${text.footer_terms}</a>
      <a class="contact-bottom__link2" href="${prefix}/privacy.html">${text.footer_privacy}</a>
      <a class="contact-bottom__link2" href="${prefix}/site-map.html">${text.footer_sitemap}</a>
      </div>
      </div>
      </div>
    `;

    const existing = document.querySelector('.contact-bottom');
    if (existing) {
      existing.replaceWith(footer);
    } else {
      (document.querySelector('main') || document.body).appendChild(footer);
    }

    if (!document.querySelector('link[rel="stylesheet"][href*="font-awesome"]')) {
      const icons = document.createElement('link');
      icons.rel = 'stylesheet';
      icons.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css';
      document.head.appendChild(icons);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureFooter);
  } else {
    ensureFooter();
  }
})();
