// Démonstration non officielle. Prix indicatifs, à confirmer avec l'établissement.
export const BUSINESS = {
  "slug": "au-burger-voyageur-marans",
  "storageKey": "au-burger-voyageur-marans_cart_v1",
  "name": "Au Burger Voyageur",
  "shortName": "Au Burger Voyageur",
  "neighborhood": "Marans, France",
  "tagline": "Burgers aux saveurs du monde avec des producteurs locaux, à Marans.",
  "heroImage": "/images/hero-loja.webp",
  "heroAlt": "Au Burger Voyageur",
  "address": "66 Rue Gambetta, 17230 Marans",
  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Au%20Burger%20Voyageur%20Marans",
  "hoursText": "Horaires à confirmer",
  "openLabel": "Démo",
  "closedLabel": "Démo",
  "ratingLabel": "Voir sur Google Maps",
  "whatsapp": "5511977044976",
  "orderTypes": [
    {
      "id": "retirada",
      "label": "À emporter"
    },
    {
      "id": "mesa",
      "label": "Sur place"
    }
  ],
  "payments": [
    "Carte bancaire",
    "Espèces"
  ],
  "paymentSummary": "Carte bancaire, Espèces (à confirmer)",
  "highlights": [
    "Bœuf et pain locaux",
    "Recettes voyageuses",
    "Commandez sur WhatsApp"
  ],
  "upgradeOffer": null,
  "primaryCta": {
    "categoryId": "voyage",
    "label": "Les burgers du voyage"
  },
  "secondaryCta": {
    "categoryId": "smash",
    "label": "Smash et végé"
  },
  "searchPlaceholder": "Chercher dans la carte...",
  "footerSubtext": "Proposition de carte en ligne, pas encore activée.",
  "tutorialSteps": [
    {
      "id": "0",
      "iconName": "smartphone",
      "badge": "1 · Un seul lien",
      "title": "La carte s’ouvre sur le téléphone",
      "desc": "Aucune application : le client ouvre le lien ou scanne le QR code et voit photos et prix.",
      "tip": "Fonctionne depuis Google Maps, Instagram et WhatsApp."
    },
    {
      "id": "1",
      "iconName": "trending",
      "badge": "2 · Personnalisation",
      "title": "Formule et suppléments",
      "desc": "Le client choisit sa boisson en formule et ses suppléments sur chaque burger.",
      "tip": "Le total se calcule tout seul."
    },
    {
      "id": "2",
      "iconName": "message",
      "badge": "3 · Commande sur WhatsApp",
      "title": "Tout arrive bien organisé",
      "desc": "Articles, quantités, retrait et paiement dans un seul message."
    },
    {
      "id": "3",
      "iconName": "zap",
      "badge": "4 · Sans commission",
      "title": "Les commandes sont à vous",
      "desc": "Au Burger Voyageur reçoit les commandes en direct, sans commission.",
      "tip": "Essayez de composer une commande."
    }
  ]
}

export const CATEGORIES = [
  {
    "id": "voyage",
    "name": "Les burgers du voyage",
    "subtitle": "Nos destinations"
  },
  {
    "id": "smash",
    "name": "Smash et végé",
    "subtitle": "Aussi à la carte"
  },
  {
    "id": "autres",
    "name": "Et aussi",
    "subtitle": "Enfant, poulet, frites et dessert"
  }
]

export const FEATURED_IDS = [
  "francais",
  "baroudeur",
  "italien",
  "smashb"
]
export const CROSS_SELL_DRINK_IDS = []

export const ITEMS = [
  {
    "id": "francais",
    "category": "voyage",
    "name": "Le Français",
    "price": 14.0,
    "image": "/images/francais.webp",
    "desc": "Steak, raclette, poitrine, oignons rouges confits, cornichon, salade.",
    "options": [
      {
        "id": "menu",
        "label": "Boisson en formule",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans boisson",
          {
            "label": "Boisson soft",
            "delta": 1.0
          },
          {
            "label": "Bière ou verre de vin",
            "delta": 3.0
          }
        ]
      },
      {
        "id": "sup",
        "label": "Supplément",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans supplément",
          {
            "label": "Fromage",
            "delta": 1.0
          },
          {
            "label": "Poitrine",
            "delta": 1.0
          },
          {
            "label": "Pancetta",
            "delta": 1.0
          },
          {
            "label": "Chorizo",
            "delta": 1.0
          },
          {
            "label": "Œuf",
            "delta": 2.0
          },
          {
            "label": "Steak",
            "delta": 4.0
          }
        ]
      }
    ]
  },
  {
    "id": "anglais",
    "category": "voyage",
    "name": "L’Anglais",
    "price": 14.0,
    "image": "/images/anglais.webp",
    "desc": "Steak, cheddar fumé, poitrine, tomates confites, oignons rouges, salade.",
    "options": [
      {
        "id": "menu",
        "label": "Boisson en formule",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans boisson",
          {
            "label": "Boisson soft",
            "delta": 1.0
          },
          {
            "label": "Bière ou verre de vin",
            "delta": 3.0
          }
        ]
      },
      {
        "id": "sup",
        "label": "Supplément",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans supplément",
          {
            "label": "Fromage",
            "delta": 1.0
          },
          {
            "label": "Poitrine",
            "delta": 1.0
          },
          {
            "label": "Pancetta",
            "delta": 1.0
          },
          {
            "label": "Chorizo",
            "delta": 1.0
          },
          {
            "label": "Œuf",
            "delta": 2.0
          },
          {
            "label": "Steak",
            "delta": 4.0
          }
        ]
      }
    ]
  },
  {
    "id": "iberique",
    "category": "voyage",
    "name": "L’Ibérique",
    "price": 14.0,
    "image": "/images/iberique.webp",
    "desc": "Steak, brebis, chorizo, tomates confites, cornichon, salade.",
    "options": [
      {
        "id": "menu",
        "label": "Boisson en formule",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans boisson",
          {
            "label": "Boisson soft",
            "delta": 1.0
          },
          {
            "label": "Bière ou verre de vin",
            "delta": 3.0
          }
        ]
      },
      {
        "id": "sup",
        "label": "Supplément",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans supplément",
          {
            "label": "Fromage",
            "delta": 1.0
          },
          {
            "label": "Poitrine",
            "delta": 1.0
          },
          {
            "label": "Pancetta",
            "delta": 1.0
          },
          {
            "label": "Chorizo",
            "delta": 1.0
          },
          {
            "label": "Œuf",
            "delta": 2.0
          },
          {
            "label": "Steak",
            "delta": 4.0
          }
        ]
      }
    ]
  },
  {
    "id": "italien",
    "category": "voyage",
    "name": "L’Italien",
    "price": 15.0,
    "image": "/images/italien.webp",
    "desc": "Steak, taleggio DOP, pancetta, tomates confites, cornichon, salade.",
    "options": [
      {
        "id": "menu",
        "label": "Boisson en formule",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans boisson",
          {
            "label": "Boisson soft",
            "delta": 1.0
          },
          {
            "label": "Bière ou verre de vin",
            "delta": 3.0
          }
        ]
      },
      {
        "id": "sup",
        "label": "Supplément",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans supplément",
          {
            "label": "Fromage",
            "delta": 1.0
          },
          {
            "label": "Poitrine",
            "delta": 1.0
          },
          {
            "label": "Pancetta",
            "delta": 1.0
          },
          {
            "label": "Chorizo",
            "delta": 1.0
          },
          {
            "label": "Œuf",
            "delta": 2.0
          },
          {
            "label": "Steak",
            "delta": 4.0
          }
        ]
      }
    ]
  },
  {
    "id": "americain",
    "category": "voyage",
    "name": "L’Américain",
    "price": 15.0,
    "image": "/images/americain.webp",
    "desc": "Pulled pork maison, cheddar fumé, cornichon, oignons rouges confits, sauce barbecue.",
    "options": [
      {
        "id": "menu",
        "label": "Boisson en formule",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans boisson",
          {
            "label": "Boisson soft",
            "delta": 1.0
          },
          {
            "label": "Bière ou verre de vin",
            "delta": 3.0
          }
        ]
      },
      {
        "id": "sup",
        "label": "Supplément",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans supplément",
          {
            "label": "Fromage",
            "delta": 1.0
          },
          {
            "label": "Poitrine",
            "delta": 1.0
          },
          {
            "label": "Pancetta",
            "delta": 1.0
          },
          {
            "label": "Chorizo",
            "delta": 1.0
          },
          {
            "label": "Œuf",
            "delta": 2.0
          },
          {
            "label": "Steak",
            "delta": 4.0
          }
        ]
      }
    ]
  },
  {
    "id": "baroudeur",
    "category": "voyage",
    "name": "Le Baroudeur",
    "price": 15.0,
    "image": "/images/baroudeur.webp",
    "desc": "Steak, camembert AOP, pommes rôties au miel, noix, pesto, salade.",
    "options": [
      {
        "id": "menu",
        "label": "Boisson en formule",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans boisson",
          {
            "label": "Boisson soft",
            "delta": 1.0
          },
          {
            "label": "Bière ou verre de vin",
            "delta": 3.0
          }
        ]
      },
      {
        "id": "sup",
        "label": "Supplément",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans supplément",
          {
            "label": "Fromage",
            "delta": 1.0
          },
          {
            "label": "Poitrine",
            "delta": 1.0
          },
          {
            "label": "Pancetta",
            "delta": 1.0
          },
          {
            "label": "Chorizo",
            "delta": 1.0
          },
          {
            "label": "Œuf",
            "delta": 2.0
          },
          {
            "label": "Steak",
            "delta": 4.0
          }
        ]
      }
    ]
  },
  {
    "id": "touriste",
    "category": "voyage",
    "name": "Le Touriste",
    "price": 15.0,
    "image": "/images/touriste.webp",
    "desc": "Aiguillettes de poulet, cheddar fumé, oignons rouges, tomates confites, salade.",
    "options": [
      {
        "id": "menu",
        "label": "Boisson en formule",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans boisson",
          {
            "label": "Boisson soft",
            "delta": 1.0
          },
          {
            "label": "Bière ou verre de vin",
            "delta": 3.0
          }
        ]
      },
      {
        "id": "sup",
        "label": "Supplément",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans supplément",
          {
            "label": "Fromage",
            "delta": 1.0
          },
          {
            "label": "Poitrine",
            "delta": 1.0
          },
          {
            "label": "Pancetta",
            "delta": 1.0
          },
          {
            "label": "Chorizo",
            "delta": 1.0
          },
          {
            "label": "Œuf",
            "delta": 2.0
          },
          {
            "label": "Steak",
            "delta": 4.0
          }
        ]
      }
    ]
  },
  {
    "id": "king",
    "category": "voyage",
    "name": "God Save the King",
    "price": 15.0,
    "image": "/images/king.webp",
    "desc": "Steak, stilton AOP, poitrine, tomates confites, oignons rouges, salade.",
    "options": [
      {
        "id": "menu",
        "label": "Boisson en formule",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans boisson",
          {
            "label": "Boisson soft",
            "delta": 1.0
          },
          {
            "label": "Bière ou verre de vin",
            "delta": 3.0
          }
        ]
      },
      {
        "id": "sup",
        "label": "Supplément",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans supplément",
          {
            "label": "Fromage",
            "delta": 1.0
          },
          {
            "label": "Poitrine",
            "delta": 1.0
          },
          {
            "label": "Pancetta",
            "delta": 1.0
          },
          {
            "label": "Chorizo",
            "delta": 1.0
          },
          {
            "label": "Œuf",
            "delta": 2.0
          },
          {
            "label": "Steak",
            "delta": 4.0
          }
        ]
      }
    ],
    "tag": "L’Anglais Royal"
  },
  {
    "id": "alsacien",
    "category": "voyage",
    "name": "L’Alsacien",
    "price": 15.0,
    "image": "/images/alsacien.webp",
    "desc": "Steak, munster AOP, poitrine, galette de pommes de terre, cornichon, salade.",
    "options": [
      {
        "id": "menu",
        "label": "Boisson en formule",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans boisson",
          {
            "label": "Boisson soft",
            "delta": 1.0
          },
          {
            "label": "Bière ou verre de vin",
            "delta": 3.0
          }
        ]
      },
      {
        "id": "sup",
        "label": "Supplément",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans supplément",
          {
            "label": "Fromage",
            "delta": 1.0
          },
          {
            "label": "Poitrine",
            "delta": 1.0
          },
          {
            "label": "Pancetta",
            "delta": 1.0
          },
          {
            "label": "Chorizo",
            "delta": 1.0
          },
          {
            "label": "Œuf",
            "delta": 2.0
          },
          {
            "label": "Steak",
            "delta": 4.0
          }
        ]
      }
    ],
    "tag": "Éphémère"
  },
  {
    "id": "smashb",
    "category": "smash",
    "name": "Smash Burger",
    "price": 13.0,
    "image": "/images/smashb.webp",
    "desc": "Steak, cheddar fumé ou chili doux, tomate, oignon rouge, salade. Cheddar à préciser en remarque.",
    "options": [
      {
        "id": "menu",
        "label": "Boisson en formule",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans boisson",
          {
            "label": "Boisson soft",
            "delta": 1.0
          },
          {
            "label": "Bière ou verre de vin",
            "delta": 3.0
          }
        ]
      },
      {
        "id": "sup",
        "label": "Supplément",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans supplément",
          {
            "label": "Fromage",
            "delta": 1.0
          },
          {
            "label": "Poitrine",
            "delta": 1.0
          },
          {
            "label": "Pancetta",
            "delta": 1.0
          },
          {
            "label": "Chorizo",
            "delta": 1.0
          },
          {
            "label": "Œuf",
            "delta": 2.0
          },
          {
            "label": "Steak",
            "delta": 4.0
          }
        ]
      }
    ]
  },
  {
    "id": "smashxl",
    "category": "smash",
    "name": "Smash Burger XL",
    "price": 17.0,
    "image": "/images/smashxl.webp",
    "desc": "Double steak, double fromage.",
    "options": [
      {
        "id": "menu",
        "label": "Boisson en formule",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans boisson",
          {
            "label": "Boisson soft",
            "delta": 1.0
          },
          {
            "label": "Bière ou verre de vin",
            "delta": 3.0
          }
        ]
      },
      {
        "id": "sup",
        "label": "Supplément",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans supplément",
          {
            "label": "Fromage",
            "delta": 1.0
          },
          {
            "label": "Poitrine",
            "delta": 1.0
          },
          {
            "label": "Pancetta",
            "delta": 1.0
          },
          {
            "label": "Chorizo",
            "delta": 1.0
          },
          {
            "label": "Œuf",
            "delta": 2.0
          },
          {
            "label": "Steak",
            "delta": 4.0
          }
        ]
      }
    ]
  },
  {
    "id": "vege",
    "category": "smash",
    "name": "Le Végé",
    "price": 14.0,
    "image": "/images/vege.webp",
    "desc": "Galette de pois chiche aux épices, brebis, tomates et oignons rouges confits, salade.",
    "options": [
      {
        "id": "menu",
        "label": "Boisson en formule",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans boisson",
          {
            "label": "Boisson soft",
            "delta": 1.0
          },
          {
            "label": "Bière ou verre de vin",
            "delta": 3.0
          }
        ]
      },
      {
        "id": "sup",
        "label": "Supplément",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Sans supplément",
          {
            "label": "Fromage",
            "delta": 1.0
          },
          {
            "label": "Poitrine",
            "delta": 1.0
          },
          {
            "label": "Pancetta",
            "delta": 1.0
          },
          {
            "label": "Chorizo",
            "delta": 1.0
          },
          {
            "label": "Œuf",
            "delta": 2.0
          },
          {
            "label": "Steak",
            "delta": 4.0
          }
        ]
      }
    ]
  },
  {
    "id": "enfant",
    "category": "autres",
    "name": "Menu enfant",
    "price": 9.9,
    "image": "/images/enfant.webp",
    "desc": "Cheese burger ou aiguillettes de poulet, frites, dessert et boisson.",
    "options": []
  },
  {
    "id": "aiguillettes",
    "category": "autres",
    "name": "Aiguillettes de poulet multigraines",
    "price": 11.5,
    "image": "/images/aiguillettes.webp",
    "desc": "Aiguillettes panées.",
    "options": []
  },
  {
    "id": "frites",
    "category": "autres",
    "name": "Frites maison",
    "price": 3.0,
    "image": "/images/frites.webp",
    "desc": "Frites maison.",
    "options": [
      {
        "id": "taille",
        "label": "Taille",
        "type": "single",
        "defaults": [
          0
        ],
        "choices": [
          "Moyenne",
          {
            "label": "Grande",
            "delta": 1.5
          }
        ]
      }
    ]
  },
  {
    "id": "dessert",
    "category": "autres",
    "name": "Dessert maison",
    "price": 2.0,
    "image": "/images/dessert.webp",
    "desc": "Dessert du moment.",
    "options": []
  }
]

const eur = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })
export function formatEUR(v) {
  return eur.format(v)
}

export function isOpenNow() {
  return true
}
