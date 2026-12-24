// Journal de développement : UNE entrée par build, la plus récente EN PREMIER.
// Pour ajouter un build : copier le premier bloc au début de la liste et le remplir.
// Texte brut uniquement (pas de HTML) : la page l'affiche tel quel.
// Rappel : parler des cartes, créatures et légendes, jamais d'un peuple ou d'une religion.
window.DEVLOG = [
  {
    version: "0.1.143",
    date: "2026-12-24",
    titre: "Une messagerie, des guides et une intro animée",
    points: [
      "L'écran Informations, avec le bouton « i » de l'accueil : une messagerie pour recevoir des messages et des cadeaux, les actualités du jeu et les liens de la communauté.",
      "Un guide présente chaque menu à sa première ouverture : la Collection, la Boutique, le pass, la piste de gloire et les autres.",
      "Boutique, onglet Offres : douze lots en aperçu, dont certains changent chaque semaine. Rien ne s'achète encore en euros.",
      "Les Options s'ouvrent avec l'engrenage de l'accueil, et les crédits y ont leur onglet.",
      "Windows et Android portent maintenant le même numéro de version.",
      "La cinématique d'ouverture est maintenant animée. En portrait, le miroir brisé et la remise de la couronne ont leur propre image, en hauteur.",
      "Corrigé sur téléphone : la liste du niveau de collection ne saute plus quand tu prends plusieurs récompenses à la suite.",
      "Corrigé sur téléphone : l'accueil et les menus vont jusqu'en haut de l'écran, et les nuages de Zeus entourent l'écran en laissant le plateau visible.",
      "Poséidon : la carte visée se brise quand le trident la touche, plus avant.",
      "L'Élixir se gagne seulement avec les cartes de ton deck, plus avec celles créées pendant la partie.",
      "Une carte créée en partie, comme la Relique Mineure, n'ouvre plus l'écran de découverte.",
      "Le compteur d'images par seconde a disparu sur téléphone."
    ]
  },
  {
    version: "0.1.136",
    date: "2026-12-23",
    titre: "Le jeu se tient debout sur téléphone",
    points: [
      "Le format portrait : sur Android, le jeu se joue maintenant debout, à une main. Le plateau, la main et tous les écrans ont été redessinés pour ça.",
      "Sur Windows, le jeu reste en paysage, et tu peux passer en portrait dans les Options, avec « Format de l'écran ».",
      "La fiche d'une carte ou d'un objet s'affiche toujours au même endroit pendant la partie.",
      "Les quêtes : une pastille sur chaque onglet montre où une récompense attend.",
      "Le niveau 50 du pass a son illustration : Quetzalcoatl, variante du Cinquième Soleil.",
      "Les bulles de la première mission parlent maintenant aussi aux joueurs sur téléphone.",
      "Corrigé : la flèche des menus de la Collection, qui s'affichait en carré sur Android."
    ]
  },
  {
    version: "0.1.131",
    date: "2026-12-22",
    titre: "Des cartes qui s'éveillent, des quêtes et un objet à la une",
    points: [
      "La maîtrise : une carte que tu joues gagne de l'Élixir, qui sert à la faire monter de rang. Son cadre et son nom se transforment, et au rang V elle s'éveille avec un fond et des particules tirés au sort. C'est purement cosmétique.",
      "L'objet à la une : chaque semaine, un objet de victoire sort dans une partie libre sur deux. L'accueil l'annonce, à toi d'adapter ton deck.",
      "Les quêtes : du jour, de la semaine et de la saison. Celles du jour que tu n'as pas finies sont reportées.",
      "Le pass de saison est refait : un niveau gratuit sur deux, puis des niveaux bonus sans fin. Un niveau demande maintenant 500 XP au lieu de 150 : ton niveau baisse, mais les récompenses déjà prises restent à toi.",
      "Le niveau de collection : chaque rang acheté le fait monter et donne des récompenses, avec un coffre tous les dix niveaux.",
      "À collectionner : des bordures de cartes, une soixantaine de nouveaux titres et un avatar pour chaque carte.",
      "Les boosters s'achètent maintenant en Poussière, et les avatars coûtent moins cher.",
      "L'accueil, Mes decks et l'écran de chaque carte sont refaits. Le dos et l'avatar se choisissent pour chaque deck.",
      "En partie, un clic sur un avatar montre la Force, la main, le deck restant et les cartes détruites.",
      "Le jeu existe aussi en anglais (dans les Options), et les textes sont plus gros sur téléphone."
    ]
  },
  {
    version: "0.1.125",
    date: "2026-12-10",
    titre: "Saison 1 : le Serpent à plumes, la Boutique et la piste de gloire",
    points: [
      "La saison 1 commence : un nouveau panthéon, le Serpent à plumes, avec ses 30 cartes, son arène au sommet d'une pyramide dans la jungle, sa musique et sa police de titre. Dix de ses cartes sortent cette saison.",
      "Nouvelle mécanique, l'Éveil : une carte à « Éveil N » se réveille au tour N et déclenche son effet ; un petit soleil de jade en haut de la carte te le rappelle. Certaines cartes éveillent leurs alliées, Xiuhtecuhtli rejoue les Éveils.",
      "Nouvel objet de victoire : la Pierre du Soleil.",
      "Deux nouvelles Divines avec leur entrée : Quetzalcoatl, le serpent de plumes qui s'enroule autour de sa carte, et Mictlantecuhtli, qui fait remonter sa carte du puits du Mictlan.",
      "La Boutique ouvre : cartes du jour (en Poussière), boosters par panthéon (en Essence), conversion de Poussière en Essence, cosmétiques du jour (variantes, dos de carte, avatars, titres, en Éclats Divins). Chaque achat demande une validation.",
      "Tout en haut de la Boutique, les cartes de saison : quelques cartes du Serpent à plumes chaque semaine, qui changent chaque lundi à minuit (semaine 1 : Guerrier Aigle, Guerrier Jaguar, Colibri de jade).",
      "La piste de gloire : gagne des parties pour monter de Mortel à Souverain des Mythes ; chaque palier donne une récompense (monnaie, titre, dos de carte, avatar). Le dernier palier offre le dos « Couronne de Plumes ».",
      "Nouvelle fin de partie : VICTOIRE ou DÉFAITE en grandes lettres, puis l'écran des récompenses (gloire et monnaies gagnées).",
      "Création de deck : nom, titre, dos de carte et avatar pour chaque deck, depuis Mes decks.",
      "Collection : en Collection limitée, une carte que tu n'as pas mais que tu as déjà vue est grisée ; une carte jamais vue reste une silhouette noire. La première fois que l'adversaire joue une carte inconnue, elle s'affiche en grand.",
      "En partie : les cartes se résolvent dans l'ordre où tu les as posées ; tu peux reprendre la dernière carte posée en la glissant vers ta main, et annuler ta fin de tour tant que l'adversaire n'a pas fini.",
      "Nouvel onglet « Code testeur » dans les Options : entre le code reçu avec ce build pour recevoir de quoi essayer la Boutique."
    ]
  },
  {
    version: "0.1.122",
    date: "2026-12-06",
    titre: "Un nouveau moteur de son, une cinématique plus belle",
    points: [
      "Tout le son du jeu passe maintenant par Wwise, un moteur audio professionnel : interface, sons de cartes, effets et musiques. Le mixage est plus propre et plus homogène.",
      "La musique s'efface en douceur quand une carte Divine arrive, puis revient : plus de coupure sèche.",
      "Fenrir, le Grand Méchant Loup, la Chimère et Sekhmet ont enfin un vrai bruit de découpe quand ils déchirent une carte.",
      "Les halos de rareté ont été refaits : ils s'éteignent doucement autour de la carte, sans bord visible, en jeu comme dans la Collection.",
      "La Pleureuse du Nil fait enfin ce que dit son texte : elle pioche une carte et te rend 1 Destin au tour suivant dès qu'elle est posée (avant, l'effet attendait sa destruction).",
      "La cinématique d'ouverture est refaite : les cinq cours (l'Olympe, Asgard, la Douat, le Royaume des contes, Takama-ga-hara) montrent maintenant les vraies cartes du jeu, et elle se termine sur le titre de Vessara.",
      "Au lancement : le logo de Unity, puis « Powered by Wwise ». Les crédits mentionnent Wwise."
    ]
  },
  {
    version: "0.1.120",
    date: "2026-12-03",
    titre: "Des effets qui racontent ce que fait la carte",
    points: [
      "Les dix Divines ont une entrée spectaculaire refaite : la vague de Poséidon, la foudre de Zeus, Hel qui sort de terre, la pluie de feu et l'épée de Surtr, le ciel étoilé de Nout, l'ankh d'Osiris, le reflet du Miroir magique, la plume enflammée du Phénix, l'éclipse d'Amaterasu et les mille visages de Nurarihyon.",
      "Athéna, Cerbère, Méduse et Odin ont aussi leur révélation : le spectre de la chouette, les portes des enfers, la marée de serpents, Odin sur Sleipnir qui plante Gungnir dans sa carte.",
      "En dessous des Divines, plus de grande entrée à la pose : chaque carte montre plutôt ce qu'elle fait, au moment où elle le fait. Les griffes déchirent la carte détruite, les lames l'entaillent, le marteau de Thor l'écrase, le faucon d'Horus pique dessus, l'éclat de miroir de la Reine des neiges la gèle.",
      "Ce qui était invisible se voit : la main d'ombre d'Autolycos qui chipe ton Destin, le Destin que Mimir, la Norne, Ra ou Athéna rapportent à chaque tour, la bulle de Baldr ou le bronze de l'Automate quand une destruction les épargne, le bouclier de Talos quand un vol de Destin échoue.",
      "Les révélations ne se chevauchent plus : la carte suivante attend la fin des effets et des sons de la précédente.",
      "La campagne est refaite : de vrais objets de victoire, des bulles réécrites, et des missions guidées où le guide ne te laisse poser que les cartes qu'il demande.",
      "Odin doit maintenant sacrifier une carte alliée pour piocher ses 3 cartes (son texte disait déjà que c'était obligatoire).",
      "Les portraits des avatars ont été recadrés à la main."
    ]
  },
  {
    version: "0.1.119",
    date: "2026-11-22",
    titre: "Chaque carte a sa voix, son histoire et son effet",
    points: [
      "Les 150 cartes ont maintenant leur propre son à la pose : cris, rugissements, instruments ou coups selon la créature. Des sons de destruction par univers et un nouveau son de résurrection s'y ajoutent.",
      "Chaque carte a un petit texte d'histoire, lisible dans la Collection quand tu l'ouvres en grand.",
      "Le Kraken laisse sa place à Scylla, la créature à six têtes de chien : nouvelle illustration, six variantes de style et un tout nouvel effet, où ses têtes jaillissent de la mer, aussi bien à la pose que sur la carte qu'elle détruit.",
      "Le fond du Japon est refait : un papier clair avec une branche de cerisier, pour ne plus le confondre avec celui de la Grèce.",
      "Les titres des cartes nordiques changent de police : bien plus lisibles.",
      "L'adversaire choisit ses cibles à la pose, comme le ferait un joueur : Esprit de la Forge ne détruit plus le jeton créé au même tour. Le texte de l'Éclaireur Spartiate est corrigé.",
      "Six illustrations signalées par les testeurs ont été détourées à la main (Raijin, Baba Yaga, la Reine des neiges). Merci pour les retours !",
      "Huit dos de cartes à choisir dans le Profil, plus cinq dos illustrés, un par univers.",
      "Le Phénix déploie ses ailes de feu au retournement ; Horus, Isis, Nephthys et la Valkyrie laissent tomber une pluie de plumes."
    ]
  },
  {
    version: "0.1.118",
    date: "2026-11-19",
    titre: "Des pochettes de booster à chaque panthéon",
    points: [
      "Le booster a maintenant six pochettes dédiées, une par univers, avec une illustration propre.",
      "Le logo de l'Examen est mieux collé à l'illustration de la pochette.",
      "Un dos de carte « saison 1 » est prêt, mais pas encore visible dans le jeu."
    ]
  },
  {
    version: "0.1.116",
    date: "2026-11-19",
    titre: "Remise à zéro dans les Options",
    points: [
      "Nouveau dans les Options : remettre la campagne ou tout le compte à zéro (il faut cliquer deux fois, pour éviter les accidents).",
      "La pochette de booster gagne des voiles en dégradé, un logo et un effet de brillance."
    ]
  },
  {
    version: "0.1.113",
    date: "2026-11-19",
    titre: "Le booster de fin de mission",
    points: [
      "Quand tu gagnes une mission, tu ouvres un booster : la pochette, les cartes révélées une par une, puis un résumé.",
      "Tu peux quitter ou passer à la mission suivante ensuite. Si tu fermes le jeu avant d'ouvrir ton booster, il t'attend au prochain lancement.",
      "Six cartes qui volent du Destin sont corrigées : elles en volent 1, au plus 1 par tour."
    ]
  },
  {
    version: "0.1.111",
    date: "2026-11-18",
    titre: "Fini le plein écran trop sombre",
    points: [
      "Le jeu était très sombre en plein écran sur certains ordinateurs. La cause venait de la façon dont Windows dessinait l'image : le jeu utilise maintenant la méthode qui marche partout.",
      "Si tu avais ce problème, il devrait avoir disparu avec cette version."
    ]
  },
  {
    version: "0.1.110",
    date: "2026-11-18",
    titre: "Détourages à la main et nouveaux effets",
    points: [
      "Une vingtaine d'illustrations de cartes ont été détourées à la main : plus de trous ni de restes de fond.",
      "Sept cartes (Barbe bleue, Izanami, le joueur de flûte, le scarabée sacré, Yuki-onna et d'autres) ont leur illustration recadrée.",
      "Des effets de pose retouchés dans la foulée."
    ]
  },
  {
    version: "0.1.109",
    date: "2026-11-18",
    titre: "Une vraie lumière sur chaque carte",
    points: [
      "Les effets de pose des 150 cartes utilisent maintenant une lumière additive : les flammes, éclairs et auras brillent au lieu d'être de simples images posées.",
      "Les dix cartes Divines ont été refaites : chaque effet suit le pouvoir de sa carte, avec une fumée plus réaliste.",
      "Le Phénix a des ailes de plumes de feu."
    ]
  },
  {
    version: "0.1.108",
    date: "2026-11-17",
    titre: "Effets de pose : Rares et Communes",
    points: [
      "Les 40 cartes Rares et les 50 Communes ont chacune leur effet de pose.",
      "Une passe graphique redessine une quinzaine d'effets : auras plus lisibles, fumées allégées, cœurs de lumière plus clairs.",
      "Ammit a un vrai crâne de crocodile."
    ]
  },
  {
    version: "0.1.95",
    date: "2026-11-16",
    titre: "Les Épiques s'animent",
    points: [
      "Les 30 cartes Épiques ont leur effet de pose, dont les griffures de la Chimère et le crâne de l'Hydre.",
      "Revue d'équilibre : plusieurs cartes qui ne servaient à rien (Fenrir, Khnoum, Ptah, Raiponce) ont été refondues.",
      "La Relique mineure rend 1 Destin quand elle est détruite ou sacrifiée."
    ]
  },
  {
    version: "0.1.68",
    date: "2026-11-15",
    titre: "Ta collection prend forme",
    points: [
      "Tu ne possèdes plus toutes les cartes d'office : la collection se construit avec les boosters et la campagne.",
      "Nouvelle option « Collection limitée » pour jouer avec ce que tu as vraiment.",
      "Les nouvelles cartes sont annoncées quand tu les obtiens."
    ]
  }
];
