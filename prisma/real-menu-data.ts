export interface SeedMenuItem {
  name: string;
  description: string;
  price: number;
  dietary?: "VEG" | "VEGAN" | "BEVERAGE";
  isSignature?: boolean;
  isSpicy?: boolean;
  isJain?: boolean;
}

export interface SeedMenuCategory {
  book: "ALL_DAY" | "INDIAN_KITCHEN" | "BEVERAGES";
  name: string;
  slug: string;
  description?: string;
  items: SeedMenuItem[];
}

export const REAL_ELOURA_MENU: SeedMenuCategory[] = [
  // ==========================================
  // BOOK 1: THE ALL DAY TABLE
  // ==========================================
  {
    book: "ALL_DAY",
    name: "Toast & Brunch",
    slug: "toast-and-brunch",
    description: "Toasted sourdough, fresh burrata & slow-morning plates.",
    items: [
      {
        name: "Burrata & Heirloom Tomato",
        description:
          "Creamy fresh burrata paired with juicy heirloom tomatoes, fragrant basil and a drizzle of extra virgin olive oil.",
        price: 395,
        isJain: true,
      },
      {
        name: "Smoked Ricotta Fig",
        description:
          "Silky smoked ricotta layered with sweet figs, complemented by delicate herbs and toasted sourdough.",
        price: 345,
      },
      {
        name: "Avocado & Black Sesame",
        description:
          "Creamy smashed avocado spread over toasted sourdough, finished with nutty black sesame and fresh seasoning.",
        price: 345,
        isJain: true,
      },
      {
        name: "Truffle Mushroom Bruschetta",
        description:
          "Golden toasted bread topped with sautéed mushrooms, aromatic truffle and fresh herbs.",
        price: 365,
      },
      {
        name: "Caramelised Onion & Brie",
        description:
          "Slow-caramelised onions paired with creamy brie cheese on crisp toasted bread.",
        price: 355,
      },
      {
        name: "Whipped Feta & Pepper",
        description:
          "Light and creamy whipped feta topped with roasted peppers, herbs and a touch of olive oil.",
        price: 335,
      },
      {
        name: "Miso Butter Corn",
        description:
          "Sweet corn tossed in rich miso butter, delivering a perfect balance of savoury, creamy and umami flavours.",
        price: 325,
      },
      {
        name: "Avocado Sourdough Toast with Sauce",
        description:
          "Toasted sourdough topped with creamy avocado and our signature sauce for a refreshing, flavourful bite.",
        price: 345,
      },
    ],
  },
  {
    book: "ALL_DAY",
    name: "Small Plates & Chaat",
    slug: "small-plates-and-chaat",
    description: "Contemporary chaat, crisp small plates & global shareables.",
    items: [
      {
        name: "Amsterdam Fries",
        description:
          "Golden crispy fries tossed with rich seasoning and served with a delicious creamy dip.",
        price: 345,
      },
      {
        name: "Burrata Chaat",
        description:
          "A contemporary twist on Indian chaat featuring creamy burrata, tangy chutneys, crunchy elements and aromatic spices.",
        price: 495,
        isSignature: true,
      },
      {
        name: "Sindhi Pakwan Nachos",
        description:
          "Crispy traditional Sindhi pakwan transformed into a fusion-style nacho experience with vibrant chutneys and toppings.",
        price: 445,
        isSignature: true,
      },
      {
        name: "Dal Chawal Arancini",
        description:
          "A delicious Indian-Italian fusion of seasoned dal and rice, shaped into golden crispy bites.",
        price: 425,
      },
      {
        name: "Chaat Tacos",
        description:
          "Crispy taco shells filled with exciting Indian chaat flavours, tangy chutneys and crunchy toppings.",
        price: 420,
      },
      {
        name: "Mini Samosa Sliders",
        description:
          "Miniature sliders inspired by classic samosa flavours, served with vibrant chutneys and delicious fillings.",
        price: 425,
      },
      {
        name: "Thai Chaat",
        description:
          "A refreshing fusion of Thai-inspired flavours, crunchy textures, tangy dressing and aromatic herbs.",
        price: 425,
        isSpicy: true,
      },
      {
        name: "Truffle Corn Croquettes",
        description:
          "Golden crispy croquettes filled with sweet corn and aromatic truffle flavours.",
        price: 395,
      },
      {
        name: "Paneer Borek",
        description:
          "Delicate pastry filled with seasoned paneer, baked until golden and crisp.",
        price: 325,
      },
      {
        name: "Gochujang Paneer Steak",
        description:
          "Grilled paneer glazed with Korean-inspired gochujang sauce, delivering a balance of sweet, spicy and savoury flavours.",
        price: 425,
        isSpicy: true,
      },
      {
        name: "Hummus Sourdough Bowl",
        description:
          "Creamy house-style hummus served with crisp sourdough, fresh accompaniments and a drizzle of olive oil.",
        price: 320,
      },
      {
        name: "Fruit Platter",
        description:
          "A refreshing selection of seasonal fresh fruits, beautifully presented for a naturally sweet experience.",
        price: 280,
      },
      {
        name: "Five-Flavour Pani Puri",
        description:
          "Crispy puris filled with five exciting flavourful waters, bringing a burst of tangy, spicy and refreshing sensations.",
        price: 275,
      },
    ],
  },
  {
    book: "ALL_DAY",
    name: "Salads",
    slug: "salads",
    description: "Crisp greens, seasonal fruit & house dressings.",
    items: [
      {
        name: "The Watermelon Chapter",
        description:
          "Juicy watermelon paired with refreshing ingredients, delicate herbs and a light, flavourful dressing.",
        price: 445,
        isJain: true,
      },
      {
        name: "Tandoori Caesar",
        description:
          "A modern Indian twist on the classic Caesar salad, featuring tandoori-inspired flavours, crisp greens and creamy Caesar dressing.",
        price: 475,
      },
      {
        name: "The House Salad",
        description:
          "A fresh combination of seasonal greens and vegetables, tossed in our signature house dressing.",
        price: 395,
        isJain: true,
      },
    ],
  },
  {
    book: "ALL_DAY",
    name: "Handhelds & Bao",
    slug: "handhelds-and-bao",
    description: "Steamed bao, smash burgers & toasted melts.",
    items: [
      {
        name: "The Original Smash",
        description:
          "A delicious smashed patty layered with melted cheese, fresh vegetables and signature burger sauce, served in a toasted bun.",
        price: 495,
      },
      {
        name: "Crunch Banh Mi",
        description:
          "A Vietnamese-inspired sandwich featuring crisp vegetables, flavourful filling and a delicious combination of tangy and savoury elements.",
        price: 445,
      },
      {
        name: "Spicy Paneer Bao",
        description:
          "Soft steamed bao buns filled with spicy paneer, complemented by fresh vegetables and flavourful Asian sauces.",
        price: 425,
        isSpicy: true,
      },
      {
        name: "Masala Quesadilla",
        description:
          "Golden toasted tortillas filled with Indian-spiced ingredients and melted cheese, served with a flavourful dip.",
        price: 420,
      },
      {
        name: "Kimchi Focaccia Melt",
        description:
          "Toasted focaccia layered with flavourful kimchi, melted cheese and a delicious balance of spicy and savoury notes.",
        price: 445,
        isSpicy: true,
      },
    ],
  },
  {
    book: "ALL_DAY",
    name: "Pasta",
    slug: "pasta",
    description: "Handcrafted parcels, baked lasagna & comforting Italian classics.",
    items: [
      {
        name: "Wild Mushroom Ravioli",
        description:
          "Delicate pasta parcels filled with rich mushroom goodness, served with a velvety sauce and aromatic herbs.",
        price: 595,
        isSignature: true,
      },
      {
        name: "Makhani Gnocchi",
        description:
          "Soft Italian potato dumplings tossed in a rich, creamy Indian makhani sauce.",
        price: 625,
        isSignature: true,
      },
      {
        name: "Salsa Rosa Rigatoni",
        description:
          "Al dente rigatoni coated in a luscious pink tomato-cream sauce with balanced Italian flavours.",
        price: 495,
      },
      {
        name: "House Lasagna",
        description:
          "Layers of pasta, rich sauce, vegetables and cheese baked together to create a comforting Italian classic.",
        price: 490,
      },
      {
        name: "Aglio e Olio",
        description:
          "Classic Italian pasta tossed with garlic, extra virgin olive oil, chilli flakes and fresh herbs.",
        price: 395,
        isSpicy: true,
      },
      {
        name: "Build Your Pasta",
        description:
          "Create your own pasta experience by choosing your favourite pasta, sauce and preferred additions.",
        price: 525,
      },
    ],
  },
  {
    book: "ALL_DAY",
    name: "Six Signature Pizzas",
    slug: "six-signature-pizzas",
    description: "Hand-stretched crust baked crisp in our wood oven.",
    items: [
      {
        name: "The Signature",
        description:
          "Our signature handcrafted pizza, featuring a perfectly baked crust and a carefully balanced combination of flavours.",
        price: 675,
        isSignature: true,
      },
      {
        name: "Forest & Fungi",
        description:
          "A mushroom lover's delight, topped with a selection of earthy mushrooms, cheese and aromatic herbs.",
        price: 795,
      },
      {
        name: "The White",
        description:
          "A creamy white-sauce pizza layered with delicious cheese and carefully selected toppings.",
        price: 695,
        isJain: true,
      },
      {
        name: "House Classic",
        description:
          "A timeless pizza featuring classic tomato sauce, melted cheese and familiar Italian flavours.",
        price: 595,
        isJain: true,
      },
      {
        name: "Garden Harvest",
        description:
          "A celebration of garden-fresh vegetables, cheese and herbs on a perfectly baked pizza base.",
        price: 645,
        isJain: true,
      },
      {
        name: "Spice Route",
        description:
          "A flavourful fusion pizza inspired by aromatic Indian spices and bold contemporary toppings.",
        price: 645,
        isSpicy: true,
        isSignature: true,
      },
    ],
  },
  {
    book: "ALL_DAY",
    name: "Garlic Bread & Wood Oven",
    slug: "garlic-bread-and-wood-oven",
    description: "Freshly baked focaccia, baguettes & folded calzones.",
    items: [
      {
        name: "Truffle Garlic Baguette",
        description:
          "Crispy baguette infused with aromatic garlic butter and luxurious truffle flavours.",
        price: 445,
      },
      {
        name: "Black Garlic Focaccia",
        description:
          "Soft, airy focaccia infused with rich black garlic flavours and finished with aromatic olive oil.",
        price: 395,
      },
      {
        name: "Classic Garlic Bread",
        description:
          "Freshly baked bread topped with garlic butter and herbs, toasted to golden perfection.",
        price: 375,
      },
      {
        name: "Truffle Mushroom Calzone",
        description:
          "A golden folded pizza filled with creamy mushrooms, cheese and aromatic truffle flavours.",
        price: 465,
      },
    ],
  },
  {
    book: "ALL_DAY",
    name: "For The Little Ones",
    slug: "for-the-little-ones",
    description: "Mild, comforting favourites crafted for younger guests.",
    items: [
      {
        name: "Mini Margherita",
        description:
          "A mini-sized classic pizza topped with tomato sauce, melted cheese and fresh herbs.",
        price: 345,
      },
      {
        name: "Mini Paneer Slider",
        description:
          "A soft mini bun filled with delicious paneer, fresh vegetables and a mild, flavourful sauce.",
        price: 395,
      },
      {
        name: "Mac & Cheese",
        description: "Comforting macaroni coated in a rich and creamy cheese sauce.",
        price: 395,
        isJain: true,
      },
      {
        name: "Cheesy Corn Pasta",
        description: "Delicious pasta tossed with sweet corn in a creamy cheese sauce.",
        price: 375,
      },
      {
        name: "Veggie Nuggets",
        description: "Golden crispy vegetable nuggets served with a delicious dipping sauce.",
        price: 345,
      },
      {
        name: "Banana Oats Pancake",
        description:
          "Soft and fluffy pancakes prepared with banana and oats, offering a naturally sweet breakfast treat.",
        price: 425,
      },
    ],
  },
  {
    book: "ALL_DAY",
    name: "Desserts",
    slug: "desserts",
    description: "Warm pastries, playful Indian fusions & classic patisserie.",
    items: [
      {
        name: "Chimney Cake",
        description:
          "Freshly baked golden pastry with a delicate crisp exterior and soft, fluffy centre.",
        price: 495,
      },
      {
        name: "Basque Cheesecake",
        description:
          "A rich and creamy cheesecake with a beautifully caramelised top and a smooth centre.",
        price: 445,
      },
      {
        name: "Gulab Jamun Churros",
        description:
          "A delightful fusion of Spanish churros and Indian gulab jamun flavours, finished with aromatic sweetness.",
        price: 425,
      },
      {
        name: "Tiramisu Balls",
        description:
          "Bite-sized indulgences inspired by the classic Italian tiramisu, combining coffee and creamy dessert flavours.",
        price: 425,
      },
      {
        name: "Jalebi Tacos",
        description:
          "A playful Indian fusion dessert featuring crispy jalebi-inspired shells filled with delicious sweet goodness.",
        price: 445,
      },
      {
        name: "Basundi Crème Brûlée",
        description:
          "A luxurious fusion of traditional Indian basundi and French crème brulée, finished with a delicate caramelised sugar crust.",
        price: 445,
      },
      {
        name: "Ice Cream Platter",
        description:
          "A delightful selection of ice cream flavours served with delicious accompaniments.",
        price: 0,
      },
      {
        name: "Shahi Tukda",
        description:
          "A royal Indian dessert featuring golden fried bread soaked in aromatic sugar syrup, topped with rich rabri and nuts.",
        price: 0,
      },
    ],
  },

  // ==========================================
  // BOOK 2: THE INDIAN KITCHEN
  // ==========================================
  {
    book: "INDIAN_KITCHEN",
    name: "Soups & Shorba",
    slug: "soups-and-shorba",
    description: "Warm spiced shorbas and velvety bowls.",
    items: [
      {
        name: "Sweet Corn Chowder",
        description:
          "A rich and comforting creamy soup featuring sweet corn and delicate seasoning.",
        price: 325,
      },
      {
        name: "Manchow Soup",
        description:
          "A flavourful Indo-Chinese soup with finely chopped vegetables, aromatic spices and crispy noodles.",
        price: 220,
      },
      {
        name: "Pumpkin Shorba",
        description:
          "A smooth and velvety pumpkin soup infused with aromatic Indian spices.",
        price: 395,
      },
      {
        name: "Tomato Dhaniya Shorba",
        description:
          "A comforting tomato-based Indian soup enhanced with fresh coriander and delicate spices.",
        price: 375,
      },
      {
        name: "Coconut Red Lentil Soup",
        description:
          "A nourishing blend of red lentils and creamy coconut milk, infused with warming spices.",
        price: 375,
      },
      {
        name: "Broccoli Truffle Soup",
        description:
          "A silky broccoli soup elevated with luxurious truffle notes and a delicate creamy finish.",
        price: 425,
      },
    ],
  },
  {
    book: "INDIAN_KITCHEN",
    name: "From The Tandoor",
    slug: "from-the-tandoor",
    description: "Slow-marinated paneer, kebabs & charcoal-roasted plates.",
    items: [
      {
        name: "Charcoal Lemon Paneer",
        description:
          "Fresh paneer marinated with citrus and aromatic spices, grilled to perfection in the tandoor.",
        price: 420,
        isJain: true,
      },
      {
        name: "Paneer Tikka",
        description:
          "Classic paneer cubes marinated in spiced yoghurt and roasted in the traditional tandoor.",
        price: 355,
        isJain: true,
      },
      {
        name: "The 72-Hour Paneer",
        description:
          "Our signature slow-marinated paneer, developed through an extended marination process for deep flavour and tenderness.",
        price: 495,
        isSignature: true,
        isJain: true,
      },
      {
        name: "Achari Paneer Tikka",
        description:
          "Paneer marinated in tangy pickle-inspired spices and grilled in the tandoor.",
        price: 425,
        isSpicy: true,
      },
      {
        name: "Veg Galouti Kebab",
        description:
          "Delicate, melt-in-the-mouth vegetarian kebabs prepared with aromatic spices and traditional Indian flavours.",
        price: 425,
        isSignature: true,
      },
      {
        name: "Sabzi Seekh Kebab",
        description:
          "A delicious blend of seasoned vegetables and spices, shaped into seekh kebabs and grilled to perfection.",
        price: 495,
      },
      {
        name: "The Green Kebab",
        description:
          "A flavourful vegetarian kebab featuring a blend of green herbs, vegetables and aromatic spices.",
        price: 495,
        isSignature: true,
      },
      {
        name: "Thai / Malai Soya Chaap",
        description:
          "Tender soya chaap prepared in your choice of creamy malai marinade or flavourful Thai-inspired seasoning.",
        price: 495,
      },
      {
        name: "Tandoori Broccoli",
        description:
          "Fresh broccoli marinated with spiced yoghurt and roasted in the tandoor for a smoky finish.",
        price: 495,
      },
      {
        name: "Dahi Kebab",
        description:
          "Soft and creamy hung-curd kebabs seasoned with delicate spices and cooked until golden.",
        price: 0,
      },
    ],
  },
  {
    book: "INDIAN_KITCHEN",
    name: "From The Chinese Kitchen",
    slug: "from-the-chinese-kitchen",
    description: "Wok-tossed Indo-Chinese favourites.",
    items: [
      {
        name: "Chilli Garlic Noodles",
        description:
          "Wok-tossed noodles infused with bold chilli and garlic flavours, finished with fresh vegetables.",
        price: 280,
        isSignature: true,
      },
      {
        name: "Honey Chilli Potatoes",
        description:
          "Crispy potato fingers tossed in a delicious sweet, spicy and tangy honey chilli glaze.",
        price: 280,
        isSignature: true,
      },
      {
        name: "Burnt Garlic Fried Rice / Noodles",
        description:
          "Wok-tossed rice or noodles infused with aromatic burnt garlic and classic Asian seasonings.",
        price: 300,
      },
      {
        name: "Black Pepper Mushroom / Veg",
        description:
          "Fresh mushrooms or seasonal vegetables tossed in a bold black pepper sauce.",
        price: 340,
      },
      {
        name: "Manchurian Dry / Gravy",
        description:
          "Crispy vegetable dumplings tossed in a flavourful Manchurian sauce, available dry (₹280) or with gravy (₹300).",
        price: 280,
        isSignature: true,
      },
      {
        name: "Paneer Chilli Dry",
        description:
          "Crispy paneer cubes tossed with chillies, peppers and classic Indo-Chinese sauces.",
        price: 340,
        isSignature: true,
      },
    ],
  },
  {
    book: "INDIAN_KITCHEN",
    name: "Indian Mains",
    slug: "indian-mains",
    description: "Slow-simmered curries, koftas & signature paneer gravies.",
    items: [
      {
        name: "Cheese Butter Masala",
        description:
          "Soft cheese cubes simmered in a rich, creamy tomato and butter-based gravy.",
        price: 375,
      },
      {
        name: "Grandmother's Butter Paneer",
        description:
          "A comforting classic featuring tender paneer in a velvety buttery tomato gravy inspired by traditional home-style flavours.",
        price: 345,
      },
      {
        name: "Green Tomato Butter Paneer",
        description:
          "A contemporary paneer preparation featuring tangy green tomatoes blended into a rich and creamy buttery gravy.",
        price: 425,
        isSignature: true,
      },
      {
        name: "Melting Malai Kofta",
        description:
          "Delicate soft kofta dumplings served in a luxurious, mildly spiced creamy gravy.",
        price: 425,
      },
      {
        name: "Thai Chaap Curry",
        description:
          "Tender soya chaap cooked in a fragrant Thai-inspired curry with a creamy and aromatic finish.",
        price: 495,
      },
      {
        name: "Kolhapuri Fire Sabzi",
        description:
          "A bold Maharashtrian-inspired vegetable curry prepared with fiery Kolhapuri spices.",
        price: 495,
        isSpicy: true,
      },
      {
        name: "Paneer Tikka Masala",
        description:
          "Tandoor-marinated paneer simmered in a rich, spiced tomato-based masala gravy.",
        price: 390,
        isSignature: true,
      },
      {
        name: "Mushroom Do Pyaza",
        description:
          "Fresh mushrooms cooked with a generous amount of onions and aromatic Indian spices.",
        price: 380,
      },
      {
        name: "Veg Dumpling Kofta",
        description:
          "Soft vegetable dumplings served in a flavourful and creamy Indian curry.",
        price: 395,
      },
      {
        name: "Methi Paneer Masala",
        description:
          "Tender paneer cooked with aromatic fenugreek leaves in a rich and flavourful masala gravy.",
        price: 0,
      },
      {
        name: "Paneer Lababdar Masala",
        description:
          "Soft paneer cooked in a rich, creamy tomato and cashew gravy with traditional Indian spices.",
        price: 399,
      },
      {
        name: "Paneer Patiyala Tikka Masala",
        description:
          "Tandoor-style paneer prepared in a rich and flavourful Patiala-inspired masala gravy.",
        price: 0,
      },
      {
        name: "Nargis Kofta Masala",
        description:
          "A royal-inspired preparation featuring beautifully crafted vegetarian koftas served in a rich and aromatic gravy.",
        price: 0,
      },
    ],
  },
  {
    book: "INDIAN_KITCHEN",
    name: "Dal",
    slug: "dal",
    description: "Slow-simmered lentils finished with ghee & cream.",
    items: [
      {
        name: "Dal Bukhara",
        description:
          "Slow-cooked black lentils simmered to perfection with butter, cream and aromatic spices.",
        price: 595,
        isSignature: true,
      },
      {
        name: "Yellow Dal Tadka",
        description:
          "Comforting yellow lentils tempered with ghee, cumin, garlic and traditional Indian spices.",
        price: 325,
        isJain: true,
      },
      {
        name: "Dhanshak Dal",
        description:
          "A hearty Parsi-inspired lentil preparation combining lentils, vegetables and aromatic spices.",
        price: 495,
      },
    ],
  },
  {
    book: "INDIAN_KITCHEN",
    name: "Rice & Biryani",
    slug: "rice-and-biryani",
    description: "Fragrant basmati, saffron pulao & signature biryani.",
    items: [
      {
        name: "Chef's Signature Biryani",
        description:
          "Aromatic basmati rice layered with flavourful vegetables, traditional biryani spices and our chef's signature touch.",
        price: 475,
        isSignature: true,
      },
      {
        name: "Zafrani Pulao",
        description:
          "Fragrant basmati rice delicately infused with saffron and aromatic spices.",
        price: 345,
        isJain: true,
      },
      {
        name: "Green Peas Pulao",
        description:
          "Light and flavourful basmati rice cooked with sweet green peas and mild spices.",
        price: 275,
        isJain: true,
      },
      {
        name: "Jeera Rice",
        description: "Fluffy basmati rice tempered with aromatic cumin seeds.",
        price: 275,
        isJain: true,
      },
      {
        name: "Steamed Rice",
        description:
          "Perfectly steamed fluffy rice, a simple and comforting accompaniment to Indian curries.",
        price: 199,
      },
    ],
  },
  {
    book: "INDIAN_KITCHEN",
    name: "Breads",
    slug: "breads",
    description: "Fresh from the clay tandoor and inverted griddle.",
    items: [
      {
        name: "Tandoori Roti",
        description:
          "Traditional whole-wheat flatbread cooked in the clay oven for a rustic, smoky flavour.",
        price: 115,
      },
      {
        name: "Naan",
        description: "Soft and fluffy leavened Indian bread freshly baked in the tandoor.",
        price: 125,
      },
      {
        name: "Paneer Kulcha",
        description:
          "Soft Indian bread generously stuffed with seasoned paneer and baked until golden.",
        price: 185,
      },
      {
        name: "Lachha Paratha",
        description:
          "A traditional multi-layered Indian flatbread, cooked until crisp and golden.",
        price: 150,
      },
      {
        name: "Rumali Roti",
        description:
          "An exceptionally thin and soft Indian flatbread, traditionally cooked on an inverted griddle.",
        price: 199,
      },
      {
        name: "Naan Bhukhara",
        description:
          "A signature indulgent naan prepared in a rich, hearty style with a soft centre and beautifully baked exterior.",
        price: 395,
        isSignature: true,
      },
    ],
  },
  {
    book: "INDIAN_KITCHEN",
    name: "Papad",
    slug: "papad",
    description: "Crisp table accompaniments.",
    items: [
      {
        name: "Fried Papad",
        description: "Crispy traditional Indian papad, deep-fried until golden.",
        price: 80,
      },
      {
        name: "Roasted Papad",
        description: "Light and crispy papad, traditionally roasted for a smoky flavour.",
        price: 70,
      },
      {
        name: "Cheese Masala Papad",
        description:
          "Fried or Roasted. Crispy papad topped with cheese and a flavourful blend of Indian masala.",
        price: 149,
      },
      {
        name: "Masala Papad",
        description:
          "Fried or Roasted. Crispy papad topped with a refreshing mixture of onions, tomatoes, coriander and tangy spices.",
        price: 119,
      },
    ],
  },
  {
    book: "INDIAN_KITCHEN",
    name: "From India Beverages & Sides",
    slug: "indian-beverages-and-sides",
    description: "Cooling traditional Indian drinks and table sides.",
    items: [
      {
        name: "Masala Buttermilk",
        description:
          "A refreshing traditional Indian buttermilk blended with roasted cumin and aromatic spices.",
        price: 150,
        dietary: "BEVERAGE",
      },
      {
        name: "Masala Shikanji",
        description:
          "A refreshing Indian lemonade infused with black salt, roasted cumin and tangy spices.",
        price: 175,
        dietary: "BEVERAGE",
      },
      {
        name: "Saffron Mango Lassi",
        description:
          "A rich and creamy yoghurt-based drink blended with sweet mango and fragrant saffron.",
        price: 375,
        dietary: "BEVERAGE",
      },
      {
        name: "Raita",
        description:
          "A cooling yoghurt accompaniment delicately seasoned with traditional spices.",
        price: 95,
      },
      {
        name: "Extra Salad",
        description:
          "A fresh selection of seasonal vegetables served as a refreshing accompaniment.",
        price: 85,
      },
    ],
  },
  {
    book: "INDIAN_KITCHEN",
    name: "Enhancements",
    slug: "enhancements",
    description: "Add-ons & artisanal accompaniments.",
    items: [
      {
        name: "Truffle Oil",
        description:
          "An aromatic finishing drizzle that adds luxurious earthy truffle notes to your dish.",
        price: 80,
      },
      {
        name: "Ghee",
        description:
          "Pure clarified butter, adding a rich aroma and traditional Indian flavour.",
        price: 55,
      },
      {
        name: "Mushrooms",
        description:
          "An additional serving of flavourful mushrooms to enhance your favourite dish.",
        price: 70,
      },
      {
        name: "Extra Cheese",
        description: "A generous addition of cheese for extra creaminess and flavour.",
        price: 79,
      },
      {
        name: "Smoked Butter",
        description: "Rich butter infused with a delicate smoky aroma for an indulgent finish.",
        price: 69,
      },
      {
        name: "Veggies (as per section)",
        description:
          "An additional selection of fresh vegetables to complement your chosen dish.",
        price: 100,
      },
      {
        name: "Dips",
        description: "A selection of flavourful dips to enhance every bite.",
        price: 45,
      },
      {
        name: "Sourdough",
        description:
          "Freshly served sourdough bread with its signature tangy flavour and crisp crust.",
        price: 79,
      },
    ],
  },

  // ==========================================
  // BOOK 3: BEVERAGES MENU (All drinks made fresh to order)
  // ==========================================
  {
    book: "BEVERAGES",
    name: "The Ritual — Hot Coffee",
    slug: "the-ritual-hot-coffee",
    description: "Elektra espresso pours, steeped teas & hot chocolate.",
    items: [
      { name: "Espresso", description: "Freshly pulled single-origin shot.", price: 0, dietary: "BEVERAGE" },
      { name: "Americano", description: "Espresso lengthened with hot water.", price: 0, dietary: "BEVERAGE" },
      { name: "Cappuccino", description: "Balanced espresso, steamed milk and velvety microfoam.", price: 0, dietary: "BEVERAGE" },
      { name: "Flat White", description: "Double ristretto with silky textured milk.", price: 0, dietary: "BEVERAGE" },
      { name: "Cortado", description: "Equal parts espresso and warm steamed milk.", price: 0, dietary: "BEVERAGE" },
      { name: "Latte", description: "Smooth espresso folded into steamed milk.", price: 0, dietary: "BEVERAGE" },
      { name: "Mocha", description: "Espresso blended with rich chocolate and steamed milk.", price: 0, dietary: "BEVERAGE" },
      { name: "Masala Chai", description: "Spiced Indian tea brewed fresh to order.", price: 0, dietary: "BEVERAGE" },
      { name: "Green Tea", description: "Delicate whole-leaf green tea.", price: 0, dietary: "BEVERAGE" },
      { name: "Earl Grey", description: "Fragrant black tea infused with bergamot.", price: 0, dietary: "BEVERAGE" },
      { name: "Hot Chocolate", description: "Rich melted chocolate folded into steamed milk.", price: 0, dietary: "BEVERAGE" },
    ],
  },
  {
    book: "BEVERAGES",
    name: "Chilled Coffee",
    slug: "chilled-coffee",
    description: "Slow-steeped cold brews & iced espresso pours.",
    items: [
      { name: "Iced Americano", description: "Espresso over ice with chilled water.", price: 0, dietary: "BEVERAGE" },
      { name: "Iced Latte", description: "Double espresso and chilled milk over ice.", price: 0, dietary: "BEVERAGE" },
      {
        name: "Tiramisu Iced Latte",
        description: "Tiramisu espresso, milk, mascarpone and cocoa.",
        price: 0,
        dietary: "BEVERAGE",
        isSignature: true,
      },
      { name: "Cold Brew", description: "Slow-steeped coffee over ice, smooth and mellow.", price: 0, dietary: "BEVERAGE" },
      {
        name: "Vietnamese Iced Coffee",
        description: "Bold coffee stirred with sweet condensed milk.",
        price: 0,
        dietary: "BEVERAGE",
      },
      { name: "Iced Mocha", description: "Espresso, melted chocolate and cold milk.", price: 0, dietary: "BEVERAGE" },
    ],
  },
  {
    book: "BEVERAGES",
    name: "The Coffee Journal",
    slug: "the-coffee-journal",
    description: "Signature Coffee Creations.",
    items: [
      {
        name: "Pistachio Latte",
        description: "Velvety latte with pistachio and white chocolate.",
        price: 0,
        dietary: "BEVERAGE",
        isSignature: true,
      },
      {
        name: "Cinnamon Cloud Coffee",
        description: "Cinnamon coffee crowned with a cloud of cream.",
        price: 0,
        dietary: "BEVERAGE",
        isSignature: true,
      },
      {
        name: "Orange Tonic Cold Brew",
        description: "Cold brew, fresh orange and a crisp tonic finish.",
        price: 0,
        dietary: "BEVERAGE",
        isSignature: true,
      },
      {
        name: "Blureo Latte",
        description: "Oreo milk with blue curaçao cream and crumbles.",
        price: 0,
        dietary: "BEVERAGE",
        isSignature: true,
      },
    ],
  },
  {
    book: "BEVERAGES",
    name: "Matcha Atelier",
    slug: "matcha-atelier",
    description: "Matcha Selections.",
    items: [
      {
        name: "Clarified Matcha",
        description: "Silky, tea-forward matcha with a bright lemon lift.",
        price: 0,
        dietary: "BEVERAGE",
      },
      {
        name: "Matcha Latte",
        description: "Velvety matcha, earthy and lightly sweet.",
        price: 0,
        dietary: "BEVERAGE",
      },
      {
        name: "Strawberry Matcha",
        description: "Juicy strawberry beneath milk and earthy matcha.",
        price: 0,
        dietary: "BEVERAGE",
        isSignature: true,
      },
      {
        name: "Lagoon Matcha",
        description: "Blue base, creamy milk and a green matcha crown.",
        price: 0,
        dietary: "BEVERAGE",
      },
      {
        name: "Blueberry Matcha",
        description: "House blueberry compote, milk, matcha and vanilla.",
        price: 0,
        dietary: "BEVERAGE",
      },
    ],
  },
  {
    book: "BEVERAGES",
    name: "Tea Garden",
    slug: "tea-garden",
    description: "House-brewed Iced Teas.",
    items: [
      { name: "Peach Iced Tea", description: "Black tea, ripe peach and fresh lemon.", price: 0, dietary: "BEVERAGE" },
      { name: "Lemon Iced Tea", description: "Brisk black tea and fresh lemon, gently sweet.", price: 0, dietary: "BEVERAGE" },
      { name: "Kokum Iced Tea", description: "Ruby-hued tea with tangy kokum and mellow sweetness.", price: 0, dietary: "BEVERAGE" },
    ],
  },
  {
    book: "BEVERAGES",
    name: "Wanderings — Signature Coolers",
    slug: "wanderings-coolers",
    description: "Botanical, fruit-forward sparkling coolers made fresh to order.",
    items: [
      { name: "Cucumber Coast", description: "Cucumber and green apple with lime, honey and a crisp soda finish.", price: 0, dietary: "BEVERAGE" },
      { name: "Garden Dew", description: "Cucumber and basil brightened with lemon, honey and a gentle sparkle.", price: 0, dietary: "BEVERAGE" },
      { name: "Berry Eclipse", description: "Deep berry reduction, fresh lemon and mellow honey, lightly sparkling.", price: 0, dietary: "BEVERAGE" },
      { name: "Peach Drift", description: "Ripe peach and yuzu cordial with lemon, light and floral.", price: 0, dietary: "BEVERAGE" },
      { name: "Lavender Sunset", description: "Lavender, citrus and honey finished with a grenadine sunset.", price: 0, dietary: "BEVERAGE" },
      { name: "Yuzu Blossom", description: "Bright yuzu and lemon with orange blossom and soda.", price: 0, dietary: "BEVERAGE" },
      {
        name: "Mango Chilli Cooler",
        description: "Mango, lime and honey with black salt and a warm chilli finish.",
        price: 0,
        dietary: "BEVERAGE",
        isSpicy: true,
      },
      { name: "Passionfruit Basil Cooler", description: "Passionfruit and lime lifted by basil, long and sparkling.", price: 0, dietary: "BEVERAGE" },
      { name: "Guava Bloom", description: "Pink guava, lemon and hibiscus with a light white-grape finish.", price: 0, dietary: "BEVERAGE" },
      { name: "Kokum Citrus Spritz", description: "Tangy kokum and lime with honey, black salt and soda.", price: 0, dietary: "BEVERAGE" },
    ],
  },
  {
    book: "BEVERAGES",
    name: "The Classics — Mojitos",
    slug: "the-classics-mojitos",
    description: "Freshly muddled virgin mojitos.",
    items: [
      { name: "Classic Virgin Mojito", description: "Fresh mint and lime with chilled soda.", price: 0, dietary: "BEVERAGE" },
      { name: "Green Apple Mojito", description: "Tart green apple, mint and lime.", price: 0, dietary: "BEVERAGE" },
      { name: "Pineapple Mojito", description: "Juicy pineapple, garden mint and lime.", price: 0, dietary: "BEVERAGE" },
      { name: "Watermelon Mojito", description: "Fresh watermelon, mint and lime, served without soda.", price: 0, dietary: "BEVERAGE" },
      { name: "Orange Mojito", description: "Sweet orange, lime and fresh mint.", price: 0, dietary: "BEVERAGE" },
    ],
  },
  {
    book: "BEVERAGES",
    name: "Fresh Juices",
    slug: "fresh-juices",
    description: "Cold-pressed & freshly squeezed fruit juices.",
    items: [
      { name: "Fresh Orange", description: "Freshly squeezed sweet orange juice.", price: 0, dietary: "BEVERAGE" },
      { name: "Fresh Pineapple", description: "Freshly pressed golden pineapple juice.", price: 0, dietary: "BEVERAGE" },
      { name: "Fresh Watermelon", description: "Chilled freshly pressed watermelon juice.", price: 0, dietary: "BEVERAGE" },
    ],
  },
  {
    book: "BEVERAGES",
    name: "The Float Collection",
    slug: "the-float-collection",
    description: "Sparkling fruit floats crowned with vanilla cream.",
    items: [
      { name: "Strawberry Float", description: "Strawberry and sparkling soda under vanilla ice cream.", price: 0, dietary: "BEVERAGE" },
      { name: "Pineapple Float", description: "Tropical pineapple and soda crowned with vanilla cream.", price: 0, dietary: "BEVERAGE" },
      { name: "Mango Float", description: "Ripe mango and soda beneath creamy vanilla.", price: 0, dietary: "BEVERAGE" },
    ],
  },
  {
    book: "BEVERAGES",
    name: "Milkshakes",
    slug: "milkshakes",
    description: "Classic & Signature Milkshakes.",
    items: [
      { name: "Chocolate", description: "Rich and thick with deep cocoa notes.", price: 0, dietary: "BEVERAGE" },
      { name: "Oreo", description: "Vanilla and cookie blend with chocolate and crunch.", price: 0, dietary: "BEVERAGE" },
      { name: "Lotus Biscoff", description: "Caramelised biscuit and creamy vanilla.", price: 0, dietary: "BEVERAGE", isSignature: true },
      { name: "Strawberry", description: "Smooth strawberry with a fruity finish.", price: 0, dietary: "BEVERAGE" },
      { name: "Midnight Berry", description: "Blackcurrant and cream with a hint of rock salt.", price: 0, dietary: "BEVERAGE" },
      { name: "Banana", description: "Naturally sweet, creamy banana.", price: 0, dietary: "BEVERAGE" },
    ],
  },
];

