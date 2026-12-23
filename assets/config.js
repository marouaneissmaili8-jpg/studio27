/* ==========================================================================
   CONFIGURATION DU SITE — modifie uniquement ce fichier pour mettre à jour
   ta boutique, ton guide et tes réseaux. Aucun build nécessaire.
   ========================================================================== */
window.SITE = {
  brand: "Studio 27",
  tagline: "Des outils simples pour avancer.",
  email: "contact@exemple.com", // ← ton email de contact

  // Ta boutique Payhip (bouton « Tout voir sur Payhip » + bouton principal du hero)
  storeUrl: "https://payhip.com/",

  // Lien du guide PDF (ton lien CPA / smartlink)
  // Utilisé par les boutons « Débloquer le guide PDF » de la landing (index.html)
  guideUrl: "https://smartlink.sh/l/2Uzf6O",

  // -------------------------------------------------------------------------
  // PRODUITS DE LA BOUTIQUE (rendus sous forme de cartes)
  // Remplace url par le lien de chaque produit sur Payhip (ex: https://payhip.com/b/xxxx)
  // accent: "sage" | "terra" | "ochre"
  // -------------------------------------------------------------------------
  products: [
    {
      id: "guide-2027",
      title: "Guide 2027",
      subtitle: "Le plan clair pour bien démarrer janvier — PDF complet.",
      price: "49 MAD",
      comparePrice: "79 MAD",
      tag: "Nouveau",
      accent: "terra",
      url: "https://payhip.com/"
    },
    {
      id: "pack-productivite",
      title: "Pack Productivité",
      subtitle: "6 vidéos prêtes à poster + scripts + musiques.",
      price: "149 MAD",
      comparePrice: "199 MAD",
      tag: "Best-seller",
      accent: "sage",
      url: "https://payhip.com/"
    },
    {
      id: "toolkit-createur",
      title: "Toolkit Créateur",
      subtitle: "Templates, checklists et modèles pour créer plus vite.",
      price: "89 MAD",
      comparePrice: "",
      tag: "Pratique",
      accent: "ochre",
      url: "https://payhip.com/"
    }
  ],

  // -------------------------------------------------------------------------
  // RESSOURCES / OFFRES PARTENAIRES (CPA, affiliés, outils recommandés)
  // Laisse le tableau vide [] pour masquer la section.
  // Exemple à décommenter et adapter :
  // deals: [
  //   { title: "Hébergement site pas cher", text: "Le mien pour lancer un site en 10 min.", price: "à partir de 2 €/mois",
  //     tag: "Recommandé", url: "https://TON-LIEN-CPA-OU-AFFILIE", cta: "Voir l'offre" }
  // ],
  // -------------------------------------------------------------------------
  deals: [],

  // -------------------------------------------------------------------------
  // RÉSEAUX (laisse url vide "" pour masquer un réseau)
  // -------------------------------------------------------------------------
  socials: [
    { label: "TikTok", handle: "@toncompte", url: "", icon: "tiktok" },
    { label: "Facebook", handle: "Ta page", url: "", icon: "facebook" },
    { label: "Instagram", handle: "@toncompte", url: "", icon: "instagram" },
    { label: "YouTube", handle: "Ta chaîne", url: "", icon: "youtube" }
  ]
};
