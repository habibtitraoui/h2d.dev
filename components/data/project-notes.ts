import type { ProjectSlug } from './portfolio';

type Text = { en: string; fr: string; ar: string };
export type ProjectNotes = {
  workflow: Text;
  implementation: Text;
  related?: ProjectSlug;
  readme?: boolean;
};
const text = (en: string, fr: string, ar: string): Text => ({ en, fr, ar });

/** Editorial notes, not raw README embeds. Only the current project's notes leave the server. */
export const notes: Record<ProjectSlug, ProjectNotes> = {
  eduformation: {
    workflow: text(
      'A learner can start from a path such as Onboarding & Company Culture, open its modules and return to My progress to see what remains. Live sessions and earned certificates have their own views.',
      'L’apprenant choisit un parcours, par exemple l’intégration à l’entreprise, ouvre ses modules puis consulte sa progression. Les sessions en direct et les certificats ont leurs propres vues.',
      'يختار المتعلّم مساراً مثل التعريف بثقافة الشركة، ثم يفتح وحداته ويعود إلى صفحة التقدّم لمعرفة ما تبقّى. وللجلسات المباشرة والشهادات صفحات مستقلة.'),
    implementation: text(
      'The administration area separates course content, scheduled sessions and certificate settings from the learner’s workspace. These archive screens document the platform; the public EduFormation brand site is a separate project.',
      'L’administration sépare les cours, les sessions programmées et les réglages des certificats de l’espace apprenant. Ces captures documentent la plateforme, distincte du site vitrine public.',
      'تفصل مساحة الإدارة بين محتوى الدورات ومواعيد الجلسات وإعدادات الشهادات وبين واجهة المتعلّم. توثّق هذه اللقطات المنصة نفسها، أما موقع التعريف العام فهو مشروع مستقل.'),
    related: 'edu-formation-landing',
  },
  'mercus-ai': {
    workflow: text(
      'The landing page starts with the work an e-commerce team needs to cover: qualify an enquiry, confirm an order and follow up. The workforce section maps those tasks to agents before the visitor reaches the demo enquiry.',
      'La page part des besoins d’une équipe e-commerce : qualifier une demande, confirmer une commande et assurer le suivi. La section des agents associe ces tâches à des rôles avant la demande de démo.',
      'تبدأ الصفحة بمهام فريق المتجر: تأهيل الاستفسار وتأكيد الطلب ومتابعته. يربط قسم الفريق هذه المهام بوكلاء محدّدين قبل الوصول إلى طلب العرض.'),
    implementation: text(
      'In the React source, src/features/landing separates section components from the copy in data/content.ts. This repository documents the product presentation, not the runtime that would execute the agents.',
      'Dans le code React, src/features/landing sépare les composants de section des textes de data/content.ts. Le dépôt présente le produit, pas le moteur d’exécution des agents.',
      'يفصل مجلد src/features/landing في مشروع React بين مكوّنات الأقسام والنصوص في data/content.ts. يقدّم هذا المستودع واجهة التعريف بالمنتج وليس محرّك تشغيل الوكلاء.'),
  },
  'littoral-crm': {
    workflow: text(
      'An agent works from a sales pipeline, while the manager reads totals for active, won and lost leads. A separate calendar puts follow-up tasks and planned content on a date rather than leaving them in a lead record.',
      'L’agent travaille dans le pipeline commercial, tandis que le responsable consulte les totaux de prospects actifs, gagnés et perdus. Un calendrier associe les relances et les contenus à une date.',
      'يتابع الوكيل فرص البيع عبر مراحلها، بينما يطّلع المدير على أعداد الفرص النشطة والمكتسبة والمفقودة. ويربط تقويم مستقل مهام المتابعة والمحتوى المخطّط بمواعيد محدّدة.'),
    implementation: text(
      'Airtable interfaces present the same pipeline as filtered manager reports and agent work queues. The gallery shows aggregate views and the calendar, not the underlying prospect records or a shared base link.',
      'Les interfaces Airtable déclinent le pipeline en rapports filtrés et en vues de travail pour les agents. La galerie montre des agrégats et le calendrier, sans fiches de prospects ni lien de partage de la base.',
      'تعرض واجهات Airtable مسار المبيعات في تقارير قابلة للتصفية للمدير وقوائم عمل للوكلاء. يقتصر المعرض على المؤشرات المجمّعة والتقويم، دون سجلات العملاء أو رابط قاعدة البيانات.'),
  },
  'amaya-dz': {
    workflow: text(
      'A visitor browses phone accessories at retail prices. Staff-created accounts can use wholesale or super-wholesale pricing; the team can then follow an order through its lifecycle and print a French A4 invoice.',
      'Le visiteur parcourt les accessoires au prix de détail. Les comptes créés par l’équipe peuvent bénéficier du gros ou du super-gros. L’équipe suit ensuite la commande et imprime une facture A4 en français.',
      'يتصفّح الزائر ملحقات الهاتف بأسعار التجزئة. ويمكن للحسابات التي ينشئها الموظفون الاستفادة من أسعار الجملة أو الجملة الكبرى، ثم يتابع الفريق الطلب ويطبع فاتورة A4 بالفرنسية.'),
    implementation: text(
      'The Next.js app separates storefront, account and administration routes. Prisma models the orders and accounts, while the interface defaults to Arabic RTL with French and English alternatives. The repository guide covers local setup and the pricing rules.',
      'Next.js sépare la boutique, le compte client et l’administration. Prisma modélise commandes et comptes. L’arabe RTL est proposé par défaut, avec le français et l’anglais. Le guide décrit l’installation et les règles de prix.',
      'يفصل تطبيق Next.js بين مسارات المتجر والحساب والإدارة. وتمثّل نماذج Prisma الطلبات والحسابات. الواجهة عربية من اليمين إلى اليسار افتراضياً مع الفرنسية والإنجليزية. يشرح دليل المستودع الإعداد المحلي وقواعد التسعير.'),
    readme: true,
  },
  'outreach-workspace': {
    workflow: text(
      'The operator imports a CSV, checks which rows have a usable address and reviews the proposed message for each lead. Message preparation and sending are separate decisions; the activity view records what has already been sent.',
      'L’opérateur importe un CSV, vérifie les adresses utilisables et relit le message proposé pour chaque prospect. Préparer un message et l’envoyer sont deux décisions distinctes ; le journal conserve les envois.',
      'يستورد المشغّل ملف CSV ويتحقّق من الصفوف ذات العناوين الصالحة ويراجع الرسالة المقترحة لكل جهة. إعداد الرسالة وإرسالها قراران منفصلان، ويسجّل سجل النشاط ما أُرسل بالفعل.'),
    implementation: text(
      'The Python workspace runs locally and handles imports, templates and sending there. Its published counterpart is a separate read-only snapshot. Only a cropped overview is shown here, without the lead list or email drafts.',
      'L’espace Python fonctionne en local et y gère imports, modèles et envois. Sa version hébergée est un instantané distinct en lecture seule. Seule une vue d’ensemble recadrée est montrée, sans liste ni brouillons.',
      'تعمل مساحة Python محلياً وتتولّى الاستيراد والقوالب والإرسال. أمّا النسخة المستضافة فهي لقطة مستقلة للقراءة فقط. نعرض جزءاً من شاشة الملخّص دون قائمة الجهات أو مسودّات البريد.'),
    related: 'outreach-dashboard',
  },
  'classy-house': {
    workflow: text(
      'One page sells one item: a four-litre pressure cooker. A shopper can inspect the gallery and features, choose a delivery location and review the order total before deciding whether to place it.',
      'Une seule page présente un seul article : un autocuiseur de quatre litres. L’acheteur parcourt la galerie, choisit le lieu de livraison et vérifie le total avant de décider de commander.',
      'تقدّم الصفحة منتجاً واحداً هو قدر ضغط بسعة أربعة لترات. يتصفّح المشتري الصور والمزايا، ويحدّد مكان التوصيل ثم يراجع إجمالي الطلب قبل أن يقرّر إرساله.'),
    implementation: text(
      'The Arabic RTL interface separates Gallery, OrderForm and OrderSummary components. Shipping-fee handlers sit outside the React view so delivery prices can be reflected in the summary without rewriting the product page.',
      'L’interface arabe RTL sépare galerie, formulaire et récapitulatif. Le calcul des frais de livraison est isolé de la vue React afin que le total évolue sans réécrire la page produit.',
      'تفصل واجهة RTL العربية بين مكوّنات المعرض ونموذج الطلب والملخّص. وتبقى معالجة رسوم التوصيل خارج واجهة React ليظهر السعر في الملخّص دون تغيير صفحة المنتج.'),
  },
  'legenda-ilia': {
    workflow: text(
      'The artwork is the starting point. The shopper chooses a design, then the garment, colour and size it should be printed on before adding that combination to the cart.',
      'Le parcours commence par l’illustration. L’acheteur choisit un motif, le vêtement, la couleur et la taille avant d’ajouter cette combinaison au panier.',
      'ينطلق مسار التسوّق من الرسم. يختار الزائر التصميم ثم القطعة واللون والمقاس المراد الطباعة عليه، قبل إضافة التوليفة إلى السلّة.'),
    implementation: text(
      'The Shopify storefront uses Liquid templates for a print-on-demand catalogue. Product presentation needs to keep the artwork visible while making the purchasable variant unambiguous. The client theme source is not published here.',
      'La vitrine Shopify emploie des modèles Liquid pour un catalogue à la demande. La fiche doit laisser voir l’illustration tout en identifiant clairement la variante achetée. Le code du thème client n’est pas publié ici.',
      'تستخدم واجهة Shopify قوالب Liquid لعرض كتالوج الطباعة عند الطلب. تبرز الصفحة الرسم مع توضيح مواصفات النسخة المختارة للشراء. لا تُنشر شفرة قالب العميل هنا.'),
  },
  'maysem-al-sharq': {
    workflow: text(
      'Visitors can read about the company and its services before moving into the shop. Keeping service information outside the catalogue gives someone looking for a supplier a different path from someone choosing a product.',
      'Le visiteur découvre l’entreprise et ses services avant d’accéder à la boutique. Séparer les services du catalogue distingue la recherche d’un fournisseur de celle d’un produit.',
      'يتعرّف الزائر على الشركة وخدماتها قبل الانتقال إلى المتجر. ويمنح فصل معلومات الخدمات عن الكتالوج مساراً للباحث عن مورّد وآخر لمن يريد اختيار منتج.'),
    implementation: text(
      'WordPress carries the corporate pages and WooCommerce handles the shop within the same Arabic site. The custom theme connects the two through shared navigation and branding; the client installation is not a public repository.',
      'WordPress porte les pages institutionnelles et WooCommerce la boutique du même site arabe. Le thème relie les deux par une navigation et une identité communes. L’installation client n’a pas de dépôt public.',
      'تدير WordPress صفحات الشركة وتتولّى WooCommerce المتجر ضمن الموقع العربي نفسه. يربط القالب بين الجزأين بهوية وتنقّل موحّدين، ولا يوجد مستودع عام لنسخة العميل.'),
  },
  'puresmile-dental': {
    workflow: text(
      'A French-speaking visitor can compare treatments, see the care team and browse before-and-after examples. The appointment section follows that information, so the visitor can select a service in context.',
      'Le visiteur francophone compare les soins, découvre l’équipe et parcourt des exemples avant/après. La section rendez-vous suit ces informations pour permettre un choix de prestation éclairé.',
      'يقارن الزائر الناطق بالفرنسية العلاجات ويتعرّف على الفريق ويطّلع على أمثلة قبل العلاج وبعده. يأتي قسم المواعيد بعد ذلك ليختار الخدمة بناءً على هذه المعلومات.'),
    implementation: text(
      'The public project is a static website: index.html provides the content, styles.css the presentation and script.js the interactions. The appointment interface is not documentation of a connected patient record or scheduling backend.',
      'Le projet public est statique : index.html contient les contenus, styles.css la présentation et script.js les interactions. Le formulaire de rendez-vous ne documente pas une connexion à un dossier patient ou à un agenda métier.',
      'المشروع العام موقع ثابت: المحتوى في index.html، والمظهر في styles.css، والتفاعل في script.js. عرض واجهة المواعيد لا يعني وجود ربط موثّق بسجلات المرضى أو بنظام حجز خلفي.'),
  },
  voilee: {
    workflow: text(
      'A shopper chooses a hijab colour, saves favourites and adds a selection to the cart drawer. Quantity changes update both the total and the progress toward free shipping without leaving the collection.',
      'L’acheteuse choisit une couleur de hijab, conserve ses favoris et ajoute un article au panier latéral. Modifier la quantité actualise le total et le seuil de livraison offerte sans quitter la collection.',
      'تختار المتسوّقة لون الحجاب وتحفظ المفضّلة وتضيف اختيارها إلى السلّة الجانبية. يؤدّي تعديل الكمية إلى تحديث الإجمالي ومؤشّر الشحن المجاني دون مغادرة المجموعة.'),
    implementation: text(
      'Product options live in src/data/products.ts. A shared React cart context connects the showcase, cart drawer and checkout rather than giving each view a separate copy of the order.',
      'Les options produit sont dans src/data/products.ts. Un contexte de panier React relie la présentation, le panier latéral et le passage de commande au lieu de dupliquer la commande dans chaque vue.',
      'تُعرّف خيارات المنتجات في src/data/products.ts. ويربط سياق سلّة مشترك في React بين عرض المنتجات والسلّة الجانبية وإتمام الطلب بدلاً من تكرار بيانات الطلب في كل واجهة.'),
  },
  'edu-formation-landing': {
    workflow: text(
      'An academy or employer explores the learning features and requests a tailored demo. The page opens in Arabic, with French and English alternatives. It is an enquiry site, not the login for the learning platform.',
      'Une académie ou une entreprise découvre les fonctionnalités et demande une démo adaptée. La page s’ouvre en arabe, avec des versions française et anglaise. C’est un site de contact, pas la connexion à la plateforme.',
      'تستعرض الأكاديمية أو الشركة مزايا التعلّم ثم تطلب عرضاً مناسباً لها. يبدأ الموقع بالعربية وتتوفّر الفرنسية والإنجليزية. هذه صفحة للاستفسار وليست بوابة دخول إلى المنصّة.'),
    implementation: text(
      'Vite pre-renders the landing page. The enquiry form uses a configured contact endpoint or opens the visitor’s email app; opening a draft is not reported as delivery. The repository guide covers configuration and previewing the production build.',
      'Vite pré-rend la page. Le formulaire emploie le service configuré ou ouvre le logiciel de messagerie ; un brouillon ouvert n’est pas un message livré. Le guide couvre configuration et aperçu de production.',
      'يولّد Vite الصفحة مسبقاً. يستخدم نموذج الاستفسار خدمة الاتصال المعدّة أو يفتح تطبيق بريد الزائر؛ فتح المسودّة ليس إرسالاً. يشرح دليل المستودع الإعداد ومعاينة نسخة الإنتاج.'),
    related: 'eduformation', readme: true,
  },
  'outreach-dashboard': {
    workflow: text(
      'An authorised reviewer can browse a prepared lead list, narrow it with filters and inspect message previews. Changing the list or sending an email belongs to the local workspace, not to this hosted view.',
      'Une personne autorisée parcourt une liste préparée, la filtre et relit les messages. Modifier la liste ou envoyer un courriel relève de l’espace local et non de cette vue hébergée.',
      'يتصفّح المراجع المخوّل قائمة معدّة مسبقاً ويصفّيها ويقرأ معاينات الرسائل. يبقى تعديل القائمة أو إرسال البريد ضمن مساحة العمل المحلية لا الواجهة المستضافة.'),
    implementation: text(
      'The hosted snapshot is built from an export, so it reflects the last publication rather than a live editing session. It is access-controlled because the export contains prospect details. Neither the dataset nor its screens are embedded here.',
      'L’instantané est construit à partir d’un export et reflète la dernière publication, pas une session en temps réel. L’accès est limité car l’export contient des données de prospection. Aucune donnée ni capture n’est intégrée ici.',
      'تُبنى النسخة المستضافة من تصدير يعكس آخر نشر لا جلسة تحرير مباشرة. ولأن التصدير يحتوي على بيانات جهات محتملة، فالوصول مقيّد ولا نعرض هنا مجموعة البيانات أو شاشاتها.'),
    related: 'outreach-workspace',
  },
  'brahim-cremaillere': {
    workflow: text(
      'A workshop starts with a repair request, associates it with a customer and vehicle, then follows the job as work progresses. That connection is the important part: a job is more than an isolated note on a vehicle.',
      'L’atelier part d’une demande de réparation, l’associe à un client et à un véhicule puis suit l’intervention. Ce lien permet de conserver le contexte du travail plutôt qu’une note isolée sur le véhicule.',
      'تبدأ الورشة بطلب إصلاح وتربطه بالعميل والمركبة ثم تتابع تطوّر العمل. يحفظ هذا الربط سياق التدخّل بدلاً من الاكتفاء بملاحظة منفصلة عن المركبة.'),
    implementation: text(
      'This client application uses Next.js and Prisma. Its public project note describes the intake and tracking workflow only. Customer files, vehicle records, internal screens and the private repository are not part of the portfolio.',
      'Cette application client utilise Next.js et Prisma. La fiche publique décrit seulement la prise en charge et le suivi. Les dossiers clients, les véhicules, les écrans internes et le dépôt privé ne sont pas exposés.',
      'يعتمد تطبيق العميل على Next.js وPrisma. يوثّق هذا الملف العام سير استقبال الطلبات ومتابعتها فقط، ولا يشمل ملفات العملاء أو سجلات المركبات أو الشاشات الداخلية أو المستودع الخاص.'),
  },
  'h2d-portfolio': {
    workflow: text(
      'Start on the home page for selected work, or use the Works index to browse the full collection. Each file links the project’s purpose to its implementation, public references and available screens.',
      'L’accueil présente une sélection ; l’index Réalisations donne accès à la collection complète. Chaque fiche relie l’objectif du projet à sa réalisation, ses références publiques et ses écrans.',
      'تقدّم الصفحة الرئيسية أعمالاً مختارة، ويتيح فهرس الأعمال تصفّح المجموعة كاملة. يربط كل ملف بين غرض المشروع وطريقة تنفيذه ومراجعه العامة ولقطاته المتاحة.'),
    implementation: text(
      'The Next.js App Router builds the index and one static route per catalogue slug. Screens are served from the repository, not fetched from an external screenshot service when someone opens a page.',
      'L’App Router de Next.js génère l’index et une route statique par identifiant du catalogue. Les images proviennent du dépôt, sans appel à un service de capture à chaque visite.',
      'ينشئ App Router في Next.js الفهرس وصفحة ثابتة لكل معرّف في الكتالوج. تُخدم الصور من المستودع دون الاتصال بخدمة تصوير خارجية عند فتح الصفحة.'),
    readme: true,
  },
  'click-tour': {
    workflow: text('The public-facing prototype starts at home.html and branches into trip, flight and visa enquiries. The agency side explores a different job: maintaining offers and reviewing reservations.', 'Le prototype commence dans home.html et mène aux demandes de voyages, de vols ou de visas. L’espace agence explore la gestion des offres et la consultation des réservations.', 'يبدأ النموذج من home.html ويتفرّع إلى استفسارات الرحلات والطيران والتأشيرات. أمّا جانب الوكالة فيستكشف إدارة العروض ومراجعة الحجوزات.'),
    implementation: text('Open home.html locally for the traveller view and admin_agency/index.html for the agency interface. The repository contains HTML, CSS and browser scripts; this is a UI study, not a live reservation service.', 'Ouvrez home.html en local pour la vue voyageur et admin_agency/index.html pour l’agence. Le dépôt contient le HTML, le CSS et les scripts du navigateur : il s’agit d’une étude d’interface, pas d’un service de réservation actif.', 'يمكن فتح home.html محلياً لواجهة المسافر وadmin_agency/index.html لواجهة الوكالة. يحتوي المستودع على HTML وCSS وسكربتات المتصفّح؛ هذه دراسة واجهة وليست خدمة حجز منشورة.'),
  },
  gst: {
    workflow: text('The desktop forms separate adding a product, checking stock and recording a sale. Daily and report views bring the entries back together for review.', 'Les formulaires de bureau séparent ajout de produit, contrôle du stock et saisie d’une vente. Les vues journalières et les rapports réunissent les écritures pour consultation.', 'تفصل نوافذ تطبيق الحاسوب بين إضافة المنتج وفحص المخزون وتسجيل البيع. وتجمع الشاشات اليومية والتقارير الإدخالات لتسهيل المراجعة.'),
    implementation: text('Start with gst.sln in Visual Studio on Windows. The form/ directory contains the C# screens and the RDLC report definition; the solution includes dataset definitions and a separate setup project. There is no browser frontend.', 'Ouvrez gst.sln dans Visual Studio sous Windows. Le dossier form/ contient les écrans C# et le rapport RDLC ; la solution inclut les définitions des jeux de données et un projet d’installation. Il n’y a pas de client web.', 'نقطة البدء هي gst.sln في Visual Studio على Windows. يحتوي مجلد form/ على شاشات C# وتعريف تقرير RDLC، ويتضمّن الحل تعريفات البيانات ومشروع تثبيت مستقلاً. لا توجد واجهة متصفّح.'),
  },
  tmdb: {
    workflow: text('The home view introduces the catalogue. Movie and TV pages split the two media types so the visitor can browse posters, titles and release information without mixing the lists.', 'L’accueil introduit le catalogue. Deux pages séparent films et séries pour parcourir affiches, titres et dates sans mélanger les listes.', 'تقدّم الصفحة الرئيسية الكتالوج، وتفصل صفحتان الأفلام عن المسلسلات لعرض الملصقات والعناوين ومعلومات الإصدار دون خلط القائمتين.'),
    implementation: text('Look in src/pages/Movies.tsx and TV_Shows.tsx for the listings, and src/components for shared navigation. The Vite frontend depends on TMDB data; the repository is a browsing prototype rather than a hosting or streaming service.', 'Les listes se trouvent dans src/pages/Movies.tsx et TV_Shows.tsx, la navigation dans src/components. Le client Vite dépend des données TMDB ; c’est un prototype de catalogue, pas un service de diffusion.', 'توجد القوائم في src/pages/Movies.tsx وTV_Shows.tsx، والتنقّل المشترك في src/components. تعتمد واجهة Vite على بيانات TMDB؛ هي نموذج فهرسة وليست خدمة استضافة أو بث.'),
  },
  ecommerce: {
    workflow: text('The shop prototype explores category browsing and a cart alongside a dashboard for managing products. The two interfaces make it possible to study a catalogue from both the shopper’s and operator’s perspective.', 'Le prototype associe navigation par catégorie et panier à un tableau de gestion des produits. Les deux interfaces permettent d’étudier un catalogue côté acheteur et côté gestionnaire.', 'يجمع النموذج بين تصفّح الفئات والسلّة من جهة ولوحة لإدارة المنتجات من جهة ثانية. بذلك يمكن دراسة الكتالوج من زاويتي المشتري والمشغّل.'),
    implementation: text('The repository is split into ecomerce/ (the React/Vite client) and server/ (Express routes and Mongoose models). Follow the product and cart routes to see where the frontend hands off to persistence. No production checkout is linked.', 'Le dépôt sépare ecomerce/ (client React/Vite) de server/ (routes Express et modèles Mongoose). Les routes produits et paniers montrent le passage de l’interface à la persistance. Aucun paiement en production n’est proposé.', 'ينقسم المستودع إلى ecomerce/ لواجهة React وVite وserver/ لمسارات Express ونماذج Mongoose. توضّح مسارات المنتجات والسلّة الانتقال من الواجهة إلى التخزين. لا يوجد رابط لدفع حقيقي.'),
  },
  p0: {
    workflow: text('Each challenge pairs a story prompt with a programming task. In the second, for example, stones have a weight and an energy value: the question is which stones to keep within a limited carrying capacity.', 'Chaque défi associe un récit à un problème de programmation. Dans le deuxième, chaque pierre possède un poids et une énergie : il faut choisir lesquelles emporter sous une contrainte de capacité.', 'يربط كل تحدٍّ قصة بمسألة برمجية. في التحدّي الثاني مثلاً لكل حجر وزن وطاقة، والسؤال هو أيّ الأحجار ينبغي حملها ضمن سعة محدودة.'),
    implementation: text('Read the description and hints in each numbered folder before comparing its source solutions. The repository is a set of independent exercises across languages, not a web app or a required binary download.', 'Lisez l’énoncé et les indices dans chaque dossier avant de comparer les solutions en code source. Ce sont des exercices indépendants entre langages, pas une application web ni un binaire à télécharger.', 'اقرأ الوصف والتلميحات في مجلد كل مرحلة قبل مقارنة الحلول في الشفرة. المشروع تمارين مستقلّة بلغات مختلفة، لا تطبيق ويب ولا حاجة لتنزيل ملفات تنفيذية.'),
  },
};
