import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bike,
  Clock3,
  Crosshair,
  Heart,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';

const categories = [
  { label: 'Όλα', emoji: '🍽️' },
  { label: 'Pizza', emoji: '🍕' },
  { label: 'Burger', emoji: '🍔' },
  { label: 'Σουβλάκι', emoji: '🥙' },
  { label: 'Μαγειρευτά', emoji: '🍲' },
  { label: 'Sushi', emoji: '🍣' },
  { label: 'Σαλάτες', emoji: '🥗' },
  { label: 'Plant based', emoji: '🌱' },
  { label: 'Ζυμαρικά', emoji: '🍝' },
  { label: 'Μεξικάνικο', emoji: '🌮' },
  { label: 'Καφές', emoji: '☕' },
  { label: 'Γλυκό', emoji: '🍰' },
];

const restaurants = [
  {
    name: 'Γιαγιά Κική', type: 'Ελληνικό · Μαγειρευτά', category: 'Μαγειρευτά',
    rating: '4.8', time: '20–30', price: '1,50€', offer: '−20% σε όλο το μενού',
    image: 'photo-1547592180-85f173990554', tag: 'Σπιτικό φαγητό',
  },
  {
    name: 'Forno Rosso', type: 'Ιταλικό · Pizza', category: 'Pizza',
    rating: '4.7', time: '25–35', price: 'Δωρεάν', offer: '1+1 σε επιλεγμένες πίτσες',
    image: 'photo-1571407970349-bc81e7e96d47', tag: 'Νέα άφιξη',
  },
  {
    name: 'Bun & Done', type: 'Burger · Αμερικάνικο', category: 'Burger',
    rating: '4.9', time: '20–30', price: '1,00€', offer: 'Combo από 9,90€',
    image: 'photo-1568901346375-23c9450c58cd', tag: 'Bestseller',
  },
  {
    name: 'Nori House', type: 'Ιαπωνικό · Sushi', category: 'Sushi',
    rating: '4.6', time: '35–45', price: '2,00€', offer: '−15% σε παραγγελίες άνω των 20€',
    image: 'photo-1579871494447-9811cf80d66c', tag: 'Φρέσκο σήμερα',
  },
  {
    name: 'Daily Grind', type: 'Καφές · Brunch', category: 'Καφές',
    rating: '4.8', time: '15–25', price: 'Δωρεάν', offer: 'Καφές + snack από 5,50€',
    image: 'photo-1495474472287-4d71bcdd2085', tag: 'Πρωινό αγαπημένο',
  },
  {
    name: 'Ζάχαρη & Κανέλα', type: 'Ζαχαροπλαστείο · Γλυκό', category: 'Γλυκό',
    rating: '4.9', time: '20–30', price: '1,00€', offer: '−10% στα γλυκά ημέρας',
    image: 'photo-1488477181946-6428a0291777', tag: 'Κάτι γλυκό;',
  },
  {
    name: 'Pasta Amore', type: 'Ιταλικό · Ζυμαρικά', category: 'Ζυμαρικά',
    rating: '4.8', time: '25–35', price: '1,50€', offer: 'Ζυμαρικά ημέρας −15%',
    image: 'photo-1473093295043-cdd812d0e601', tag: 'Φρέσκο ζυμαρικό',
  },
  {
    name: 'La Cabaña', type: 'Μεξικάνικο · Tacos', category: 'Μεξικάνικο',
    rating: '4.7', time: '20–30', price: 'Δωρεάν', offer: 'Combo tacos από 8,90€',
    image: 'photo-1551504734-5ee1c4a1479b', tag: 'Καυτερή προσφορά',
  },
  {
    name: 'Green Corner', type: 'Σαλάτες · Plant based', category: 'Plant based',
    rating: '4.9', time: '15–25', price: '1,00€', offer: 'Smoothie + bowl από 10€',
    image: 'photo-1512621776951-a57141f2eefd', tag: 'Δροσερό & υγιεινό',
  },
  {
    name: 'Fresh Bowl', type: 'Σαλάτες · Υγιεινά γεύματα', category: 'Σαλάτες',
    rating: '4.8', time: '15–25', price: '1,00€', offer: '−10% στις σαλάτες ημέρας',
    image: 'photo-1512621776951-a57141f2eefd', tag: 'Φρέσκα υλικά',
  },
  {
    name: 'Street Souvlaki', type: 'Ελληνικό · Σουβλάκι', category: 'Σουβλάκι',
    rating: '4.8', time: '15–25', price: 'Δωρεάν', offer: 'Μερίδα γύρου + μπύρα 9,50€',
    image: 'photo-1529042410759-befb1204b468', tag: 'Θεσμός της γειτονιάς',
  },
  {
    name: 'Tokyo Box', type: 'Ιαπωνικό · Bowls', category: 'Sushi',
    rating: '4.6', time: '30–40', price: '1,80€', offer: '−12% σε κάθε combo',
    image: 'photo-1547592180-85f173990554', tag: 'Wok στα κάρβουνα',
  },
  {
    name: 'Dolce Vita', type: 'Ζαχαροπλαστείο · Café', category: 'Γλυκό',
    rating: '4.7', time: '20–30', price: 'Δωρεάν', offer: 'Crepes & καφές 7,50€',
    image: 'photo-1551024506-0bccd828d307', tag: 'Γλυκό με θέα',
  },
];

const productMenus = {
  Pizza: ['Μαργαρίτα', 'Πεπερόνι', 'Τέσσερα τυριά', 'Προσούτο & ρόκα', 'BBQ κοτόπουλο', 'Χωριάτικη', 'Μανιτάρια & τρούφα', 'Σπανάκι & φέτα', 'Σαλάμι piccante', 'Vegan λαχανικών'],
  Burger: ['Classic cheeseburger', 'Double smash burger', 'Crispy chicken burger', 'BBQ bacon burger', 'Mushroom Swiss burger', 'Spicy jalapeño burger', 'Blue cheese burger', 'Chicken avocado burger', 'Bacon cheddar burger', 'Truffle parmesan burger'],
  Σουβλάκι: ['Πίτα με χοιρινό σουβλάκι', 'Πίτα με κοτόπουλο', 'Πίτα με γύρο χοιρινό', 'Πίτα με γύρο κοτόπουλο', 'Καλαμάκι χοιρινό μερίδα', 'Καλαμάκι κοτόπουλο μερίδα', 'Σκεπαστή γύρος', 'Κεμπάπ με πίτα', 'Χαλούμι σε πίτα', 'Μερίδα mix grill'],
  Μαγειρευτά: ['Μουσακάς', 'Παστίτσιο', 'Γεμιστά', 'Κοτόπουλο λεμονάτο με πατάτες', 'Μοσχάρι κοκκινιστό', 'Φασολάκια λαδερά', 'Γιουβαρλάκια', 'Σπανακόρυζο', 'Φακές σούπα', 'Μπριάμ φούρνου'],
  Sushi: ['California roll', 'Salmon avocado roll', 'Tuna maki', 'Dragon roll', 'Philadelphia roll', 'Ebi tempura roll', 'Salmon nigiri', 'Spicy tuna roll', 'Veggie maki', 'Sushi set 12 τεμαχίων'],
  Σαλάτες: ['Caesar με κοτόπουλο', 'Ελληνική χωριάτικη', 'Σαλάτα κινόα με αβοκάντο', 'Ντάκος Κρήτης', 'Σπανάκι με φράουλα', 'Τόνος με καλαμπόκι', 'Ρόκα με παρμεζάνα', 'Σαλάτα με φαλάφελ', 'Κοτόπουλο με μέλι και μουστάρδα', 'Πράσινη σαλάτα με κατσικίσιο τυρί'],
  'Plant based': ['Vegan burger με μανιτάρια', 'Φαλάφελ με χούμους', 'Vegan burrito με μαύρα φασόλια', 'Φακές με ψητά λαχανικά', 'Tofu teriyaki με ρύζι', 'Ρεβίθια κάρυ με καρύδα', 'Vegan pasta με πέστο', 'Vegan nuggets με πατάτες', 'Μανιτάρια portobello στη σχάρα', 'Smoothie bowl με φρούτα'],
  Καφές: ['Freddo espresso', 'Freddo cappuccino', 'Espresso διπλός', 'Cappuccino', 'Ελληνικός καφές', 'Φίλτρου', 'Flat white', 'Latte καραμέλα', 'Matcha latte', 'Σοκολάτα ζεστή'],
  Γλυκό: ['Cheesecake φράουλα', 'Σοκολατόπιτα', 'Προφιτερόλ', 'Τιραμισού', 'Μηλόπιτα', 'Κρέπα σοκολάτα', 'Βάφλα με πραλίνα', 'Μιλφέιγ', 'Lava cake', 'Παγωτό τρεις μπάλες'],
  Ζυμαρικά: ['Spaghetti carbonara', 'Penne arrabbiata', 'Tagliatelle alfredo', 'Lasagna bolognese', 'Ravioli ricotta', 'Pesto linguine', 'Penne quattro formaggi', 'Spaghetti aglio e olio', 'Gnocchi pomodoro', 'Fettuccine με μανιτάρια'],
  Μεξικάνικο: ['Tacos al pastor', 'Chicken burrito', 'Beef quesadilla', 'Nachos με guacamole', 'Burrito bowl', 'Tacos με γαρίδες', 'Veggie fajitas', 'Quesadilla κοτόπουλο', 'Chili con carne', 'Loaded nachos'],
};

const productDescriptions = {
  Pizza: [
    'Κλασικός συνδυασμός ντομάτας, μοτσαρέλας και φρέσκου βασιλικού.',
    'Πλούσια πίτσα με λιωμένο τυρί και πικάντικο πεπερόνι.',
    'Τέσσερα τυριά σε ισορροπία, πάνω σε φρεσκοψημένη ζύμη.',
    'Προσούτο, ρόκα και παρμεζάνα σε λεπτή ιταλική βάση.',
    'Κοτόπουλο BBQ με καπνιστή σάλτσα και λιωμένο τυρί.',
    'Πίτσα με πιπεριές, ελιές, κρεμμύδι και φέτα.',
    'Αρωματικά μανιτάρια με τρούφα και κρεμώδη υφή.',
    'Σπανάκι και φέτα σε ελαφριά, τραγανή ζύμη.',
    'Πικάντικο σαλάμι και τυρί για έντονη, γεμάτη γεύση.',
    'Φυτική επιλογή με πολύχρωμα λαχανικά και vegan τυρί.',
  ],
  Burger: [
    'Μοσχαρίσιο burger με cheddar, μαρούλι και σπιτική σως.',
    'Διπλό smash burger με δύο μπιφτέκια και λιωμένο τυρί.',
    'Τραγανό φιλέτο κοτόπουλου με μαρούλι και δροσερή σως.',
    'Μοσχαρίσιο burger με bacon, BBQ σως και cheddar.',
    'Μανιτάρια σχάρας και ελβετικό τυρί σε αφράτο ψωμάκι.',
    'Πικάντικο burger με jalapeños και δροσερή σάλτσα.',
    'Μοσχαρίσιο burger με έντονο blue cheese και φρέσκο μαρούλι.',
    'Κοτόπουλο με αβοκάντο και δροσερή σως.',
    'Bacon και cheddar σε ζουμερό μοσχαρίσιο burger.',
    'Αρωματική σως τρούφας με παρμεζάνα και μοσχαρίσιο μπιφτέκι.',
  ],
  Σουβλάκι: [
    'Χοιρινό σουβλάκι σε πίτα με ντομάτα, κρεμμύδι και τζατζίκι.',
    'Καλαμάκι κοτόπουλο σε πίτα με φρέσκα λαχανικά και σως.',
    'Γύρος χοιρινός με πίτα, ντομάτα, κρεμμύδι και τζατζίκι.',
    'Γύρος κοτόπουλο σε πίτα με λαχανικά και δροσερή σως.',
    'Μερίδα από ζουμερά χοιρινά καλαμάκια, ψημένα στη σχάρα.',
    'Καλαμάκια κοτόπουλου με αρωματικά και συνοδευτικά.',
    'Χορταστική σκεπαστή με γύρο, τυρί και πατάτες.',
    'Κεμπάπ στη σχάρα σε πίτα με ντομάτα και κρεμμύδι.',
    'Ψητό χαλούμι σε πίτα με φρέσκα λαχανικά.',
    'Ποικιλία κρεατικών σχάρας με συνοδευτικά.',
  ],
  Μαγειρευτά: [
    'Παραδοσιακός μουσακάς με στρώσεις λαχανικών και κρεμώδη μπεσαμέλ.',
    'Παστίτσιο φούρνου με μακαρόνια, κιμά και μπεσαμέλ.',
    'Γεμιστές ντομάτες και πιπεριές με αρωματικό ρύζι.',
    'Κοτόπουλο λεμονάτο φούρνου με πατάτες.',
    'Μοσχάρι μαγειρεμένο αργά σε πλούσια σάλτσα ντομάτας.',
    'Φασολάκια μαγειρεμένα με ντομάτα και μυρωδικά.',
    'Γιουβαρλάκια με ρύζι σε ζεστό, λεμονάτο ζωμό.',
    'Σπανακόρυζο με φρέσκο σπανάκι, ρύζι και λεμόνι.',
    'Σούπα φακής με καρότο και αρωματικά.',
    'Λαχανικά φούρνου με πατάτα, κολοκύθι και ντομάτα.',
  ],
  Sushi: [
    'Roll με καβούρι, αβοκάντο και αγγούρι.',
    'Roll με σολομό και αβοκάντο, τυλιγμένο σε ρύζι sushi.',
    'Λεπτές μπουκιές τόνου με ρύζι και φύκι nori.',
    'Roll σολομού με αβοκάντο και γλυκιά σάλτσα.',
    'Σολομός και κρεμώδες τυρί σε κλασικό roll.',
    'Τραγανή γαρίδα tempura με ρύζι και σάλτσα.',
    'Φρέσκες φέτες σολομού πάνω σε μπαλάκια ρυζιού.',
    'Τόνος με πικάντικη σως σε ρολό με ρύζι.',
    'Vegetarian roll με αγγούρι, αβοκάντο και λαχανικά.',
    'Ποικιλία 12 τεμαχίων με διαφορετικά rolls και nigiri.',
  ],
  Σαλάτες: [
    'Τραγανό μαρούλι με κοτόπουλο, κρουτόν και dressing Caesar.',
    'Ντομάτα, αγγούρι, ελιές και φέτα σε χωριάτικη σαλάτα.',
    'Θρεπτική κινόα με αβοκάντο και φρέσκα λαχανικά.',
    'Κρητικός ντάκος με ντομάτα, φέτα και ελαιόλαδο.',
    'Τρυφερό σπανάκι με φράουλα και ελαφρύ dressing.',
    'Τόνος, καλαμπόκι και φρέσκα πράσινα λαχανικά.',
    'Ρόκα με παρμεζάνα και δροσερό dressing.',
    'Φρέσκια σαλάτα με τραγανά φαλάφελ και χούμους.',
    'Κοτόπουλο με γλυκό dressing μελιού και μουστάρδας.',
    'Πράσινα λαχανικά με κατσικίσιο τυρί και ξηρούς καρπούς.',
  ],
  'Plant based': [
    'Vegan burger με μανιτάρια και φυτικό μπιφτέκι.',
    'Τραγανά φαλάφελ με κρεμώδες χούμους.',
    'Burrito με μαύρα φασόλια, ρύζι και λαχανικά.',
    'Φακές με ψητά εποχικά λαχανικά.',
    'Tofu teriyaki με ρύζι και λαχανικά.',
    'Ρεβίθια σε αρωματικό κάρυ με γάλα καρύδας.',
    'Ζυμαρικά με φυτικό πέστο και μυρωδικά.',
    'Τραγανά vegan nuggets με πατάτες.',
    'Μανιτάρι portobello ψημένο στη σχάρα.',
    'Smoothie bowl με φρούτα και τραγανή γκρανόλα.',
  ],
  Καφές: [
    'Διπλός espresso χτυπημένος με πάγο.',
    'Κρύος cappuccino με espresso και αφρόγαλα.',
    'Διπλός espresso με έντονο άρωμα και γεμάτη γεύση.',
    'Espresso με ζεστό γάλα και βελούδινο αφρό.',
    'Ελληνικός καφές, αργά ψημένος στο μπρίκι.',
    'Αρωματικός καφές φίλτρου, ιδανικός για κάθε στιγμή.',
    'Espresso με λεπτό στρώμα ζεστού γάλακτος.',
    'Latte με γάλα και άρωμα καραμέλας.',
    'Matcha με κρεμώδες γάλα και απαλή γεύση.',
    'Ζεστή σοκολάτα με πλούσια, βελούδινη υφή.',
  ],
  Γλυκό: [
    'Κρεμώδες cheesecake με γλυκιά επικάλυψη φράουλας.',
    'Σοκολατένιο κέικ με πλούσια γεύση κακάο.',
    'Σουδάκια με κρέμα και επικάλυψη σοκολάτας.',
    'Κλασικό ιταλικό γλυκό με καφέ και κρέμα mascarpone.',
    'Μηλόπιτα με κανέλα και τραγανή βάση.',
    'Κρέπα με σοκολάτα και γλυκιά γέμιση.',
    'Τραγανή βάφλα με πραλίνα σοκολάτας.',
    'Λεπτές στρώσεις φύλλου με κρέμα patisserie.',
    'Ζεστό κέικ σοκολάτας με ρευστή καρδιά.',
    'Τρεις μπάλες παγωτού σε γεύσεις ημέρας.',
  ],
  Ζυμαρικά: [
    'Spaghetti με κρεμώδη σάλτσα, αυγό και παρμεζάνα.',
    'Penne με πικάντικη σάλτσα ντομάτας και μυρωδικά.',
    'Tagliatelle με απαλή σάλτσα κρέμας.',
    'Στρώσεις ζυμαρικών με κιμά, σάλτσα και μπεσαμέλ.',
    'Ravioli γεμιστά με ricotta και μυρωδικά.',
    'Linguine με πέστο βασιλικού και παρμεζάνα.',
    'Penne με πλούσια σάλτσα από τέσσερα τυριά.',
    'Spaghetti με σκόρδο, ελαιόλαδο και μπούκοβο.',
    'Gnocchi με σάλτσα ντομάτας και φρέσκα μυρωδικά.',
    'Fettuccine με μανιτάρια και κρεμώδη σάλτσα.',
  ],
  Μεξικάνικο: [
    'Tacos με μαριναρισμένο κρέας, κρεμμύδι και salsa.',
    'Burrito με κοτόπουλο, ρύζι, φασόλια και salsa.',
    'Quesadilla με μοσχάρι και λιωμένο τυρί.',
    'Τραγανά nachos με guacamole και συνοδευτικές σάλτσες.',
    'Bowl με ρύζι, φασόλια, λαχανικά και salsa.',
    'Tacos με γαρίδες, λάιμ και φρέσκα λαχανικά.',
    'Λαχανικά σχάρας με πιπεριές και μεξικάνικα μυρωδικά.',
    'Quesadilla κοτόπουλου με λιωμένο τυρί.',
    'Μοσχαρίσιος κιμάς με φασόλια και πικάντικη σάλτσα.',
    'Nachos με πλούσια toppings και λιωμένο τυρί.',
  ],
};

const productPrices = {
  Pizza: 8.5,
  Burger: 7.9,
  Σουβλάκι: 3.5,
  Μαγειρευτά: 8.5,
  Sushi: 6.5,
  Σαλάτες: 6.5,
  'Plant based': 7.5,
  Καφές: 2.2,
  Ζυμαρικά: 8.2,
  Μεξικάνικο: 6.9,
  Γλυκό: 4.2,
};
const extraIngredientsByCategory = {
  Pizza: ['Έξτρα μοτσαρέλα', 'Πεπερόνι', 'Μανιτάρια', 'Ελιές', 'Πιπεριές', 'Καλαμπόκι'],
  Burger: ['Έξτρα cheddar', 'Bacon', 'Αβοκάντο', 'Καραμελωμένο κρεμμύδι', 'Μανιτάρια', 'Jalapeños'],
  Σουβλάκι: ['Έξτρα πίτα', 'Πατάτες', 'Τζατζίκι', 'Κρεμμύδι', 'Ντομάτα', 'Έξτρα καλαμάκι'],
  Μαγειρευτά: ['Πατάτες τηγανητές', 'Ρύζι', 'Φέτα', 'Ψωμί', 'Σαλάτα ημέρας', 'Επιπλέον σάλτσα'],
  Sushi: ['Τζίντζερ', 'Wasabi', 'Σάλτσα σόγιας', 'Έξτρα σολομός', 'Αβοκάντο', 'Σουσάμι'],
  Σαλάτες: ['Κοτόπουλο', 'Αβοκάντο', 'Φέτα', 'Κρουτόν', 'Καλαμπόκι', 'Επιπλέον dressing'],
  'Plant based': ['Vegan τυρί', 'Αβοκάντο', 'Tofu', 'Φαλάφελ', 'Χούμους', 'Ξηροί καρποί'],
  Καφές: ['Έξτρα espresso shot', 'Γάλα βρώμης', 'Γάλα αμυγδάλου', 'Σιρόπι βανίλιας', 'Σιρόπι καραμέλας', 'Σαντιγί'],
  Γλυκό: ['Πραλίνα σοκολάτας', 'Μπισκότο', 'Φράουλες', 'Μπανάνα', 'Παγωτό', 'Σαντιγί'],
  Ζυμαρικά: ['Έξτρα παρμεζάνα', 'Κοτόπουλο', 'Μανιτάρια', 'Μπέικον', 'Πιπεριές', 'Επιπλέον σάλτσα'],
  Μεξικάνικο: ['Guacamole', 'Sour cream', 'Cheddar', 'Jalapeños', 'Μαύρα φασόλια', 'Pico de gallo'],
};
const removableIngredientsByCategory = {
  Pizza: ['Σάλτσα ντομάτας', 'Τυρί', 'Πεπερόνι', 'Μανιτάρια', 'Ελιές', 'Κρεμμύδι'],
  Burger: ['Τυρί', 'Bacon', 'Μαρούλι', 'Ντομάτα', 'Κρεμμύδι', 'Σως'],
  Σουβλάκι: ['Τζατζίκι', 'Ντομάτα', 'Κρεμμύδι', 'Πατάτες', 'Πίτα'],
  Μαγειρευτά: ['Πατάτες', 'Ρύζι', 'Σάλτσα', 'Κρεμμύδι', 'Τυρί', 'Μυρωδικά'],
  Sushi: ['Αβοκάντο', 'Αγγούρι', 'Σολομός', 'Τόνος', 'Σουσάμι', 'Πικάντικη σως'],
  Σαλάτες: ['Κοτόπουλο', 'Φέτα', 'Κρουτόν', 'Καλαμπόκι', 'Κρεμμύδι', 'Dressing'],
  'Plant based': ['Tofu', 'Φαλάφελ', 'Χούμους', 'Αβοκάντο', 'Vegan τυρί', 'Ξηροί καρποί'],
  Καφές: ['Ζάχαρη', 'Γάλα', 'Πάγος', 'Σιρόπι', 'Σαντιγί'],
  Γλυκό: ['Σοκολάτα', 'Πραλίνα', 'Μπανάνα', 'Φράουλες', 'Σαντιγί', 'Παγωτό'],
  Ζυμαρικά: ['Παρμεζάνα', 'Μπέικον', 'Μανιτάρια', 'Κοτόπουλο', 'Σάλτσα', 'Πιπεριές'],
  Μεξικάνικο: ['Κρεμμύδι', 'Cheddar', 'Guacamole', 'Jalapeños', 'Κοτόπουλο', 'Sour cream'],
};
const productImages = {
  Pizza: ['photo-1571407970349-bc81e7e96d47', 'photo-1513104890138-7c749659a591', 'photo-1593560708920-61dd98c46a4e', 'photo-1579751626657-72bc17010498'],
  Burger: ['photo-1568901346375-23c9450c58cd', 'photo-1550547660-d9450f859349', 'photo-1571091718767-18b5b1457add', 'photo-1561758033-d89a9ad46330'],
  Σουβλάκι: ['photo-1529042410759-befb1204b468', 'photo-1544025162-d76694265947', 'photo-1555939594-58d7cb561ad1'],
  Μαγειρευτά: ['photo-1547592180-85f173990554', 'photo-1476224203421-9ac39bcb3327', 'photo-1504674900247-0877df9cc836', 'photo-1547592166-23ac45744acd'],
  Sushi: ['photo-1579871494447-9811cf80d66c', 'photo-1579584425555-c3ce17fd4351', 'photo-1553621042-f6e147245754', 'photo-1617196034796-73dfa7b1fd56'],
  Σαλάτες: ['photo-1512621776951-a57141f2eefd', 'photo-1540420773420-3366772f4999', 'photo-1490645935967-10de6ba17061', 'photo-1546069901-ba9599a7e63c'],
  'Plant based': ['photo-1546069901-ba9599a7e63c', 'photo-1490645935967-10de6ba17061', 'photo-1540420773420-3366772f4999', 'photo-1512621776951-a57141f2eefd'],
  Ζυμαρικά: ['photo-1473093295043-cdd812d0e601', 'photo-1551183053-bf91a1d81141', 'photo-1473093226795-af9932fe5856', 'photo-1556761223-4c4282c73f77'],
  Μεξικάνικο: ['photo-1551504734-5ee1c4a1479b', 'photo-1613514785940-daed07799d9b', 'photo-1565299624946-b28f40a0ae38'],
  Καφές: ['photo-1495474472287-4d71bcdd2085', 'photo-1509042239860-f550ce710b93', 'photo-1445116572660-236099ec97a0', 'photo-1501339847302-ac426a4a7cbb'],
  Γλυκό: ['photo-1488477181946-6428a0291777', 'photo-1551024506-0bccd828d307', 'photo-1550745165-9bc0b252726f', 'photo-1563805042-7684c019e1cb', 'photo-1578985545062-69928b1d9587'],
};
const products = Object.entries(productMenus).flatMap(([category, names]) =>
  names.map((name, index) => ({
    id: `${category}-${index}`,
    name,
    category,
    description: productDescriptions[category][index],
    price: productPrices[category] + index * 0.65,
    image: productImages[category][index % productImages[category].length],
  })),
);

const imageUrl = (image, width = 720) => image.startsWith('/')
  ? image
  : `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=85`;

function App() {
  const [activeCategory, setActiveCategory] = useState('Όλα');
  const [search, setSearch] = useState('');
  const [restaurantFiltersOpen, setRestaurantFiltersOpen] = useState(false);
  const [restaurantCategory, setRestaurantCategory] = useState('Όλα');
  const [minimumRating, setMinimumRating] = useState('0');
  const [freeDeliveryOnly, setFreeDeliveryOnly] = useState(false);
  const [maximumDeliveryTime, setMaximumDeliveryTime] = useState('0');
  const [restaurantSort, setRestaurantSort] = useState('recommended');
  const [address, setAddress] = useState('Κουκάκι, Αθήνα');
  const [cartItems, setCartItems] = useState([]);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  const [favorites, setFavorites] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedRemovals, setSelectedRemovals] = useState([]);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [productNote, setProductNote] = useState('');
  const [checkoutStep, setCheckoutStep] = useState('cart');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [orderNumber, setOrderNumber] = useState('');

  const visibleRestaurants = useMemo(() => restaurants.filter((restaurant) => {
    const matchesCategory = activeCategory === 'Όλα' || restaurant.category === activeCategory;
    const query = search.trim().toLocaleLowerCase('el');
    const matchesSearch = !query || `${restaurant.name} ${restaurant.type} ${restaurant.category}`.toLocaleLowerCase('el').includes(query);
    return matchesCategory && matchesSearch;
  }), [activeCategory, search]);

  const filteredRestaurants = useMemo(() => {
    const filtered = visibleRestaurants.filter((restaurant) => {
      const matchesRestaurantCategory = restaurantCategory === 'Όλα' || restaurant.category === restaurantCategory;
      const matchesRating = Number(restaurant.rating) >= Number(minimumRating);
      const matchesDeliveryFee = !freeDeliveryOnly || restaurant.price === 'Δωρεάν';
      const deliveryMinutes = Number.parseInt(restaurant.time, 10);
      const matchesDeliveryTime = Number(maximumDeliveryTime) === 0 || deliveryMinutes <= Number(maximumDeliveryTime);
      return matchesRestaurantCategory && matchesRating && matchesDeliveryFee && matchesDeliveryTime;
    });

    if (restaurantSort === 'rating') {
      return filtered.sort((first, second) => Number(second.rating) - Number(first.rating));
    }
    if (restaurantSort === 'delivery') {
      return filtered.sort((first, second) => Number.parseInt(first.time, 10) - Number.parseInt(second.time, 10));
    }
    return filtered;
  }, [visibleRestaurants, restaurantCategory, minimumRating, freeDeliveryOnly, maximumDeliveryTime, restaurantSort]);

  const activeRestaurantFilterCount = [
    restaurantCategory !== 'Όλα',
    minimumRating !== '0',
    freeDeliveryOnly,
    maximumDeliveryTime !== '0',
    restaurantSort !== 'recommended',
  ].filter(Boolean).length;

  const resetRestaurantFilters = () => {
    setRestaurantCategory('Όλα');
    setMinimumRating('0');
    setFreeDeliveryOnly(false);
    setMaximumDeliveryTime('0');
    setRestaurantSort('recommended');
  };

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === 'Όλα' || product.category === activeCategory;
    const query = search.trim().toLocaleLowerCase('el');
    const matchesSearch = !query || `${product.name} ${product.category}`.toLocaleLowerCase('el').includes(query);
    return matchesCategory && matchesSearch;
  }), [activeCategory, search]);

  const cartSubtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const addToCart = (product, customization = {}) => {
    const item = {
      ...product,
      removedIngredients: customization.removedIngredients ?? [],
      addedIngredients: customization.addedIngredients ?? [],
      productNote: customization.productNote ?? '',
    };
    const cartKey = JSON.stringify([
      product.id,
      item.removedIngredients,
      item.addedIngredients,
      item.productNote,
    ]);

    setCartItems((current) => {
      const existing = current.find((cartItem) => cartItem.cartKey === cartKey);
      return existing
        ? current.map((cartItem) => cartItem.cartKey === cartKey ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem)
        : [...current, { ...item, cartKey, quantity: 1 }];
    });
  };

  const updateCartQuantity = (cartKey, change) => {
    setCartItems((current) => current
      .map((item) => item.cartKey === cartKey ? { ...item, quantity: item.quantity + change } : item)
      .filter((item) => item.quantity > 0));
  };

  const openProductDetails = (product) => {
    setSelectedProduct(product);
    setSelectedRemovals([]);
    setSelectedExtras([]);
    setProductNote('');
  };

  const toggleRemovedIngredient = (ingredient) => {
    setSelectedRemovals((current) => current.includes(ingredient)
      ? current.filter((item) => item !== ingredient)
      : [...current, ingredient]);
  };

  const toggleExtraIngredient = (ingredient) => {
    setSelectedExtras((current) => current.includes(ingredient)
      ? current.filter((item) => item !== ingredient)
      : [...current, ingredient]);
  };

  const addCustomizedProduct = (event) => {
    event.preventDefault();
    if (!selectedProduct) return;

    addToCart(selectedProduct, {
      removedIngredients: selectedRemovals,
      addedIngredients: selectedExtras,
      productNote: productNote.trim(),
    });
    setSelectedProduct(null);
  };

  const selectCategory = (category) => {
    setActiveCategory(category);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleFavorite = (name) => {
    setFavorites((current) => current.includes(name)
      ? current.filter((favorite) => favorite !== name)
      : [...current, name]);
  };

  const openCart = () => {
    setCheckoutStep('cart');
    setCartOpen(true);
  };

  const closeCart = () => {
    setCartOpen(false);
  };

  const submitOrder = (event) => {
    event.preventDefault();
    setOrderNumber(`ΠΤ-${String(Date.now()).slice(-6)}`);
    setCheckoutStep('success');
    setCartItems([]);
  };

  return (
    <div className="app-shell">
      <div className="announcement"><span className="announcement-dot" /> Η γειτονιά σου, τώρα πιο νόστιμη <span className="announcement-separator">·</span> Δες τι παίζει κοντά σου <ArrowRight size={14} /></div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Στο Πιάτο, αρχική">
          <span className="brand-mark"><span /></span>
          <span>στο<span className="brand-word-accent">πιάτο</span></span>
        </a>
        <button className="location-button" type="button" onClick={() => document.getElementById('address-input')?.focus()}>
          <span className="location-icon"><MapPin size={17} /></span>
          <span className="location-copy"><small>Παράδοση σε</small><strong>{address}</strong></span>
          <span className="location-chevron">⌄</span>
        </button>
        <nav className="header-nav" aria-label="Κύρια πλοήγηση">
          <a className="nav-link active" href="#restaurants">Εστιατόρια</a>
          <a className="nav-link" href="#how-it-works">Πώς λειτουργεί</a>
        </nav>
        <div className="header-actions">
          <button className="login-button" type="button">Σύνδεση</button>
          <button className="cart-button" type="button" onClick={openCart} aria-label={`Καλάθι, ${cartCount} προϊόντα`}>
            <ShoppingBag size={18} /><span>Καλάθι</span><span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> ΚΑΛΟ ΦΑΓΗΤΟ, ΚΑΛΗ ΔΙΑΘΕΣΗ</div>
            <h1>Το αγαπημένο σου,<br /><span>στην πόρτα σου.</span></h1>
            <p>Οι γεύσεις της γειτονιάς σου σε περιμένουν. Διάλεξε, παράγγειλε, απόλαυσε.</p>
            <form className="search-form" onSubmit={(event) => { event.preventDefault(); document.getElementById('restaurants')?.scrollIntoView({ behavior: 'smooth' }); }}>
              <label className="search-input-wrap" htmlFor="address-input"><MapPin size={18} /><input id="address-input" value={address} onChange={(event) => setAddress(event.target.value)} aria-label="Διεύθυνση παράδοσης" /><button className="locate-button" type="button" aria-label="Εντοπισμός τοποθεσίας"><Crosshair size={16} /></button></label>
              <button className="search-submit" type="submit"><Search size={17} /><span>Βρες φαγητό</span></button>
            </form>
            <div className="hero-trust"><span><Bike size={16} /> Παράδοση σε 25′</span><i /><span>Χωρίς ελάχιστη παραγγελία</span></div>
          </div>
          <div className="hero-visual" aria-label="Φρεσκομαγειρεμένο γεύμα σε τραπέζι">
            <img src={imageUrl('photo-1547592180-85f173990554', 1200)} alt="Ποικιλία από φρέσκα, πολύχρωμα πιάτα" />
            <div className="hero-image-wash" />
            <div className="floating-note"><span className="floating-note-icon">✳</span><span><strong>Φρέσκο. Τοπικό.</strong><small>Από μαγαζιά που αγαπάς.</small></span></div>
            <div className="hero-stamp"><span>GOOD</span><strong>FOOD</strong><span>GOOD MOOD</span></div>
          </div>
          <div className="hero-bottom-label">ΑΘΗΝΑ · 37°58′ Β 23°43′ Α</div>
        </section>

        <section className="category-section" aria-label="Κατηγορίες φαγητού">
          <div className="section-topline"><div><span className="section-kicker">ΤΙ ΤΡΑΒΑΕΙ Η ΟΡΕΞΗ ΣΟΥ;</span><h2>Κάτι καλό, <em>κάπου εδώ.</em></h2></div><button className="text-action" type="button" onClick={() => selectCategory('Όλα')}>Όλες οι κατηγορίες <ArrowRight size={16} /></button></div>
          <div className="category-list">
            {categories.map((category) => <button key={category.label} type="button" className={`category-item ${activeCategory === category.label ? 'selected' : ''}`} aria-pressed={activeCategory === category.label} onClick={() => selectCategory(category.label)}><span className="category-emoji">{category.emoji}</span><span>{category.label}</span></button>)}
          </div>
        </section>

        <section className="products-section" id="products" aria-label="Προϊόντα ανά κατηγορία">
          <div className="restaurant-heading">
            <div><span className="section-kicker">{activeCategory === 'Όλα' ? `${products.length} ΠΡΟΪΟΝΤΑ ΣΥΝΟΛΙΚΑ` : `${productMenus[activeCategory].length} ΠΡΟΪΟΝΤΑ ΣΤΗΝ ΚΑΤΗΓΟΡΙΑ`}</span><h2>Το μενού <em>{activeCategory === 'Όλα' ? 'της γειτονιάς' : activeCategory}</em></h2><p>{visibleProducts.length} προϊόντα διαθέσιμα</p></div>
            <div className="restaurant-tools"><label className="restaurant-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Ψάξε προϊόν..." aria-label="Αναζήτηση προϊόντος" />{search && <button type="button" onClick={() => setSearch('')} aria-label="Καθαρισμός αναζήτησης"><X size={15} /></button>}</label></div>
          </div>
          <div className="products-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap"><button className="product-image-button" type="button" onClick={() => openProductDetails(product)} aria-label={`Λεπτομέρειες για ${product.name}`}><img src={imageUrl(product.image)} alt={product.name} loading="lazy" /></button></div>
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3><button className="product-name-button" type="button" onClick={() => openProductDetails(product)}>{product.name}</button></h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-buy-row"><strong>{product.price.toFixed(2)}€</strong><button type="button" className="product-details-button" onClick={() => openProductDetails(product)}>Προσαρμογή</button></div>
                </div>
              </article>
            ))}
          </div>
          {visibleProducts.length === 0 && <div className="empty-results"><span>🔎</span><h3>Δεν βρήκαμε προϊόντα.</h3><p>Δοκίμασε άλλη αναζήτηση ή κατηγορία.</p><button type="button" onClick={() => { setSearch(''); setActiveCategory('Όλα'); }}>Καθαρισμός φίλτρων</button></div>}
        </section>

        <section className="restaurants-section" id="restaurants">
          <div className="restaurant-heading">
            <div><span className="section-kicker">ΔΙΑΛΕΓΜΕΝΑ ΓΙΑ ΣΕΝΑ</span><h2>Νόστιμες <em>αφίξεις</em></h2><p>{filteredRestaurants.length} καταστήματα · Τα αγαπημένα της γειτονιάς, ένα κλικ μακριά.</p></div>
            <div className="restaurant-tools">
              <button className={`filter-button ${restaurantFiltersOpen ? 'is-active' : ''}`} type="button" aria-label="Φίλτρα καταστημάτων" aria-expanded={restaurantFiltersOpen} aria-controls="restaurant-filter-panel" onClick={() => setRestaurantFiltersOpen((open) => !open)}>
                <SlidersHorizontal size={17} /><span>Φίλτρα{activeRestaurantFilterCount > 0 ? ` (${activeRestaurantFilterCount})` : ''}</span>
              </button>
            </div>
          </div>
          {restaurantFiltersOpen && (
            <div className="restaurant-filter-panel" id="restaurant-filter-panel">
              <label className="restaurant-filter-field"><span>Κατηγορία</span><select value={restaurantCategory} onChange={(event) => setRestaurantCategory(event.target.value)}><option value="Όλα">Όλες οι κατηγορίες</option>{categories.filter((category) => category.label !== 'Όλα').map((category) => <option key={category.label} value={category.label}>{category.label}</option>)}</select></label>
              <label className="restaurant-filter-field"><span>Ελάχιστη βαθμολογία</span><select value={minimumRating} onChange={(event) => setMinimumRating(event.target.value)}><option value="0">Όλες οι βαθμολογίες</option><option value="4.5">4.5★ και πάνω</option><option value="4.8">4.8★ και πάνω</option></select></label>
              <label className="restaurant-filter-field"><span>Μέγιστος χρόνος παράδοσης</span><select value={maximumDeliveryTime} onChange={(event) => setMaximumDeliveryTime(event.target.value)}><option value="0">Οποιοσδήποτε χρόνος</option><option value="20">Έως 20 λεπτά</option><option value="25">Έως 25 λεπτά</option><option value="30">Έως 30 λεπτά</option></select></label>
              <label className="restaurant-filter-checkbox"><input type="checkbox" checked={freeDeliveryOnly} onChange={(event) => setFreeDeliveryOnly(event.target.checked)} /><span>Μόνο δωρεάν μεταφορικά</span></label>
              <label className="restaurant-filter-field"><span>Ταξινόμηση</span><select value={restaurantSort} onChange={(event) => setRestaurantSort(event.target.value)}><option value="recommended">Προτεινόμενα</option><option value="rating">Υψηλότερη βαθμολογία</option><option value="delivery">Ταχύτερη παράδοση</option></select></label>
              <button className="reset-filters-button" type="button" onClick={resetRestaurantFilters}>Καθαρισμός φίλτρων</button>
            </div>
          )}
          <div className="restaurant-grid">
            {filteredRestaurants.map((restaurant) => <article className="restaurant-card" key={restaurant.name}>
              <div className="restaurant-image-wrap"><img src={imageUrl(restaurant.image)} alt={`Πιάτο από το ${restaurant.name}`} loading="lazy" /><span className="restaurant-tag">{restaurant.tag}</span><button className={`favorite-button ${favorites.includes(restaurant.name) ? 'is-favorite' : ''}`} type="button" onClick={() => toggleFavorite(restaurant.name)} aria-label={favorites.includes(restaurant.name) ? 'Αφαίρεση από αγαπημένα' : 'Προσθήκη στα αγαπημένα'}><Heart size={17} fill={favorites.includes(restaurant.name) ? 'currentColor' : 'none'} /></button><span className="offer-ribbon">{restaurant.offer}</span></div>
              <div className="restaurant-info"><div className="restaurant-title-row"><div><h3>{restaurant.name}</h3><span className="restaurant-type">{restaurant.type}</span></div><span className="rating"><Star size={14} fill="currentColor" /> {restaurant.rating}</span></div><div className="restaurant-meta"><span><Clock3 size={14} /> {restaurant.time}′</span><i /><span>{restaurant.price} μεταφορικά</span><button type="button" className="quick-add" onClick={() => addToCart(products.find((product) => product.category === restaurant.category))} aria-label={`Προσθήκη προϊόντος από ${restaurant.name}`}><Plus size={16} /></button></div></div>
            </article>)}
          </div>
          {filteredRestaurants.length === 0 && <div className="empty-results"><span>🔎</span><h3>Δεν βρήκαμε καταστήματα με αυτά τα φίλτρα.</h3><p>Άλλαξε τα κριτήρια ή καθάρισε τα φίλτρα.</p><button type="button" onClick={() => { setSearch(''); setActiveCategory('Όλα'); resetRestaurantFilters(); }}>Καθαρισμός φίλτρων</button></div>}
          <button className="load-more" type="button">Δες όλα τα εστιατόρια <ArrowRight size={16} /></button>
        </section>

        <section className="local-banner" id="how-it-works"><div className="banner-mark">✳</div><div><span className="section-kicker">Η ΓΕΙΤΟΝΙΑ ΣΟΥ ΕΧΕΙ ΓΕΥΣΗ</span><h2>Μικρά μαγαζιά.<br /><em>Μεγάλη αγάπη.</em></h2><p>Κάθε παραγγελία στηρίζει τους ανθρώπους που κάνουν τη γειτονιά ξεχωριστή.</p></div><a href="#restaurants" className="banner-link">Ανακάλυψε τα κοντά σου <ArrowRight size={17} /></a><div className="banner-scribble">Από εδώ.<br />Με αγάπη.</div></section>
      </main>

      <footer className="site-footer"><a className="brand footer-brand" href="#top"><span className="brand-mark"><span /></span><span>στο<span className="brand-word-accent">πιάτο</span></span></a><span>Τοπικές γεύσεις, κάθε μέρα.</span><span className="footer-copy">© 2025 Στο Πιάτο</span></footer>

      {selectedProduct && (
        <div className="modal-backdrop product-modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <section className="product-detail-panel" role="dialog" aria-modal="true" aria-labelledby="product-detail-title" onClick={(event) => event.stopPropagation()}>
            <div className="product-detail-top">
              <span className="section-kicker">ΠΡΟΣΑΡΜΟΣΕ ΤΗΝ ΠΑΡΑΓΓΕΛΙΑ ΣΟΥ</span>
              <button type="button" className="close-cart" onClick={() => setSelectedProduct(null)} aria-label="Κλείσιμο"><X size={20} /></button>
            </div>
            <div className="product-detail-summary">
              <img src={imageUrl(selectedProduct.image, 640)} alt={selectedProduct.name} />
              <div><span className="product-category">{selectedProduct.category}</span><h2 id="product-detail-title">{selectedProduct.name}</h2><p className="product-detail-description">{selectedProduct.description}</p><strong>{selectedProduct.price.toFixed(2)}€</strong></div>
            </div>
            <form className="product-customization-form" onSubmit={addCustomizedProduct}>
              <fieldset className="extra-ingredient-fieldset">
                <legend>Υλικά για αφαίρεση · επίλεξε όσα θέλεις</legend>
                <ul className="extra-ingredient-list">
                  {removableIngredientsByCategory[selectedProduct.category].map((ingredient) => (
                    <li key={ingredient}>
                      <label><input type="checkbox" checked={selectedRemovals.includes(ingredient)} onChange={() => toggleRemovedIngredient(ingredient)} /><span>{ingredient}</span></label>
                    </li>
                  ))}
                </ul>
              </fieldset>
              <fieldset className="extra-ingredient-fieldset">
                <legend>Επιπλέον υλικά · επίλεξε όσα θέλεις</legend>
                <ul className="extra-ingredient-list">
                  {extraIngredientsByCategory[selectedProduct.category].map((ingredient) => (
                    <li key={ingredient}>
                      <label><input type="checkbox" checked={selectedExtras.includes(ingredient)} onChange={() => toggleExtraIngredient(ingredient)} /><span>{ingredient}</span></label>
                    </li>
                  ))}
                </ul>
              </fieldset>
              <label><span>Σημείωση για το προϊόν</span><textarea value={productNote} onChange={(event) => setProductNote(event.target.value)} placeholder="π.χ. καλοψημένο, χωρίς αλάτι..." /></label>
              <p className="product-customization-note">Οι αλλαγές υλικών δεν αλλάζουν την τιμή σε αυτή τη demo έκδοση.</p>
              <button className="checkout-button" type="submit">Προσθήκη στο καλάθι · {selectedProduct.price.toFixed(2)}€ <Plus size={17} /></button>
            </form>
          </section>
        </div>
      )}

      {cartOpen && (
        <div className="modal-backdrop" onClick={closeCart}>
          <section className="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title" onClick={(event) => event.stopPropagation()}>
            <div className="cart-panel-head">
              <div>
                <span className="section-kicker">{checkoutStep === 'checkout' ? 'ΤΕΛΙΚΑ ΣΤΟΙΧΕΙΑ' : checkoutStep === 'success' ? 'Η ΠΑΡΑΓΓΕΛΙΑ ΕΓΙΝΕ' : 'ΚΑΤΙ ΝΟΣΤΙΜΟ ΞΕΚΙΝΑ'}</span>
                <h2 id="cart-title">{checkoutStep === 'checkout' ? 'Ολοκλήρωση παραγγελίας' : checkoutStep === 'success' ? 'Ευχαριστούμε!' : 'Το καλάθι σου'}</h2>
              </div>
              <button type="button" className="close-cart" onClick={closeCart} aria-label="Κλείσιμο"><X size={20} /></button>
            </div>

            {checkoutStep === 'cart' && (
              cartCount > 0 ? (
                <>
                  <div className="cart-items">
                    {cartItems.map((item) => (
                      <div className="cart-item" key={item.cartKey}>
                        <img className="cart-item-image" src={imageUrl(item.image, 120)} alt="" />
                        <div className="cart-item-copy"><strong>{item.name}</strong><small>{item.category} · {item.price.toFixed(2)}€</small>
                          {item.removedIngredients.length > 0 && <small>Χωρίς: {item.removedIngredients.join(', ')}</small>}
                          {item.addedIngredients.length > 0 && <small>Επιπλέον: {item.addedIngredients.join(', ')}</small>}
                          {item.productNote && <small>Σημείωση: {item.productNote}</small>}
                        </div>
                        <div className="quantity-control"><button type="button" onClick={() => updateCartQuantity(item.cartKey, -1)} aria-label={`Αφαίρεση ${item.name}`}><Minus size={14} /></button><span>{item.quantity}</span><button type="button" onClick={() => updateCartQuantity(item.cartKey, 1)} aria-label={`Προσθήκη ${item.name}`}><Plus size={14} /></button></div>
                      </div>
                    ))}
                  </div>
                  <div className="cart-summary"><span>Υποσύνολο</span><strong>{cartSubtotal.toFixed(2)}€</strong></div>
                  <button className="checkout-button" type="button" onClick={() => setCheckoutStep('checkout')}>Συνέχεια στην παραγγελία <ArrowRight size={17} /></button>
                </>
              ) : (
                <div className="empty-cart"><span>🛍️</span><h3>Το καλάθι είναι άδειο</h3><p>Βρες κάτι νόστιμο στη γειτονιά σου.</p><button type="button" onClick={closeCart}>Βρες φαγητό</button></div>
              )
            )}

            {checkoutStep === 'checkout' && (
              <form className="checkout-form" onSubmit={submitOrder}>
                <label><span>Ονοματεπώνυμο</span><input value={customerName} onChange={(event) => setCustomerName(event.target.value)} required placeholder="Πώς σε λένε;" /></label>
                <label><span>Τηλέφωνο</span><input value={phone} onChange={(event) => setPhone(event.target.value)} required type="tel" placeholder="69..." /></label>
                <label><span>Διεύθυνση παράδοσης</span><input value={address} onChange={(event) => setAddress(event.target.value)} required /></label>
                <label><span>Σημειώσεις (προαιρετικό)</span><textarea value={deliveryNotes} onChange={(event) => setDeliveryNotes(event.target.value)} placeholder="Όροφος, κουδούνι, οδηγίες..." /></label>
                <fieldset className="payment-options">
                  <legend>Τρόπος πληρωμής</legend>
                  <label className={paymentMethod === 'cash' ? 'selected' : ''}><input type="radio" name="payment" value="cash" checked={paymentMethod === 'cash'} onChange={() => setPaymentMethod('cash')} /><span>💵 Μετρητά</span></label>
                  <label className={paymentMethod === 'card' ? 'selected' : ''}><input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} /><span>💳 Κάρτα</span></label>
                </fieldset>
                {paymentMethod === 'card' && <p className="demo-payment-note">Αυτό είναι demo. Δεν θα γίνει πραγματική χρέωση ή αποθήκευση στοιχείων κάρτας.</p>}
                <div className="checkout-actions"><button type="button" className="back-button" onClick={() => setCheckoutStep('cart')}>Πίσω</button><button className="checkout-button" type="submit">Ολοκλήρωση παραγγελίας <ArrowRight size={17} /></button></div>
              </form>
            )}

            {checkoutStep === 'success' && (
              <div className="order-success"><span>✓</span><h3>Η παραγγελία καταχωρήθηκε</h3><p>Αριθμός παραγγελίας: <strong>{orderNumber}</strong></p><p>Θα ενημερωθείς στο τηλέφωνο που έδωσες.</p><button type="button" onClick={closeCart}>Κλείσιμο</button></div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

export default App;