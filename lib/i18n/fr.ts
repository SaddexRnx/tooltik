/**
 * French UI strings. Type-checked against `en.ts`: every English key must
 * exist here (and nothing extra), so translations can never drift silently.
 */

import type { Dictionary } from "./en";

export const fr: Dictionary = {
  // header / chrome
  "meta.title": "ToolTik | Préparez vos vidéos pour TikTok, 100 % dans votre navigateur",
  "meta.description":
    "Convertissez, nettoyez et vérifiez votre vidéo pour TikTok, entièrement dans votre navigateur. Aucun envoi, aucun serveur, aucun suivi.",
  "brand.name": "ToolTik",
  "nav.theme": "Thème",
  "nav.theme.light": "Clair",
  "nav.theme.dark": "Sombre",
  "nav.theme.tint": "Sombre teinté",
  "nav.language": "Changer de langue",
  "nav.devMode": "Détails développeur",
  "nav.devMode.show": "Afficher les détails développeur",
  "nav.devMode.hide": "Masquer les détails développeur",

  "simple.videoSafe": "Les pixels de votre vidéo restent exactement identiques.",
  "simple.checksDone": "Vérifié automatiquement avant votre téléchargement.",

  // honesty banner
  "honesty.body":
    "TikTok compresse chaque vidéo après l'envoi. ToolTik lui fournit un fichier propre et compatible, mais aucun outil ne peut garantir le rendu final.",

  // dropzone
  "drop.formats": "MP4, MOV, WebM ou MKV, jusqu'à 4 Go",
  "drop.selectAria": "Choisir un fichier vidéo à préparer",

  // errors
  "error.retry": "Essayer un autre fichier",
  "error.not-video":
    "Ce type de vidéo n'est pas accepté. Choisissez un fichier MP4, MOV, WebM ou MKV.",
  "error.no-moov": "Impossible de lire cette vidéo. Le fichier est peut-être endommagé ou dans un format non pris en charge.",
  "error.no-mdat": "Ce fichier semble incomplet ou corrompu.",
  "error.no-video": "Aucune piste vidéo trouvée dans ce fichier.",
  "error.unsupported-codec":
    "Ce fichier utilise {codec}, non pris en charge ici. Exportez-le en H.264/MP4 puis réessayez.",
  "error.unsupported-boxes": "Ce type de vidéo n'est pas accepté.",
  "error.fragmented":
    "Cette vidéo a été enregistrée dans un format de streaming qui ne peut pas être traité ici. Convertissez-la d'abord en fichier MP4 standard, puis réessayez.",
  "error.too-large": "Les fichiers de plus de 4 Go ne sont pas encore pris en charge.",
  "error.corrupt": "Le fichier semble corrompu ou tronqué.",
  "error.timescale-indivisible":
    "Le minutage des images de ce fichier ne peut pas être divisé exactement, cette méthode ne s'applique donc pas.",
  "error.already-has-edit-list":
    "Ce fichier contient déjà une liste de montage, cette méthode ne s'applique donc pas.",
  "error.unknown": "Un problème est survenu. Votre fichier d'origine n'a pas été modifié.",

  // file info
  "info.resolution": "Résolution",
  "info.fps": "Images par seconde",
  "info.duration": "Durée",
  "info.size": "Taille du fichier",
  "info.videoCodec": "Codec vidéo",
  "info.audioCodec": "Codec audio",
  "info.audioNone": "Sans audio",
  "info.fastStart": "Disposition d'envoi",
  "info.fastStart.yes": "Optimisé pour l'envoi",
  "info.fastStart.no": "Sera optimisé",
  "info.alreadyPatched": "Cette vidéo a déjà été traitée. Traitez plutôt votre fichier d'origine.",
  "info.decoded": "Images décodées",
  "info.decoded.unavailable": "Indisponible",
  "info.decoded.errors": "erreurs",
  "info.decodeMode.full": "Décodage complet",
  "info.decodeMode.sampled": "Décodage par échantillon",
  "info.rotation": "Rotation",
  "info.crosscheck.agree": "Le parseur indépendant confirme notre lecture de ce fichier",
  "info.crosscheck.conflict": "CONFLIT : les deux parseurs divergent sur ce fichier",
  "info.crosscheck.notrun": "Contrôle par parseur indépendant indisponible pour ce fichier",

  // decoded-content analysis (baseline decode evidence)
  "quality.black": "Images noires",
  "quality.duplicates": "Images dupliquées",
  "quality.clipped": "Images entièrement blanches",
  "quality.sharpness": "Netteté moyenne",

  // conversion + default method
  "method.clean.name": "Copie propre",
  "method.clean.desc": "Place l'index au début et supprime les dates, la localisation et les balises superflues. L'image et le son sont copiés tels quels.",
  "method.experimental": "Les méthodes expérimentales réécrivent la cadence ou les tables d'images. Des utilisateurs signalent des vidéos floues, privées ou masquées après usage. La copie propre est le choix sûr.",
  "convert.body": "Elle utilise {found}, qui pose souvent problème à l'envoi ou à la lecture. ToolTik peut la convertir en H.264 avec son AAC, directement sur cet appareil.",
  "convert.keepOpen": "Cela peut prendre quelques minutes pour les longues vidéos. Gardez cette page ouverte.",
  "convert.action": "Convertir ma vidéo",
  "convert.done": "Convertie en H.264 et AAC sur cet appareil.",
  "convert.shrink": "Cette vidéo dépasse 1080p ou 60 IPS. Une version 1080p s'envoie plus vite et se lit plus facilement.",
  "error.convert-failed": "La conversion a échoué. Votre fichier d'origine n'a pas été modifié.",
  "error.convert-unavailable": "Ce navigateur ne peut pas convertir cette vidéo. Essayez la dernière version de Chrome ou Edge, ou exportez-la en MP4 H.264.",

  // method chooser
  "method.title": "Méthode",
  "method.containerOnly": "Réécriture du conteneur uniquement",
  "method.reencode": "Réencode les médias",
  "method.videoUntouched": "Vidéo intacte",
  "method.audioUntouched": "Audio intact",
  "method.reencodesVideo": "Vidéo réencodée",
  "method.reencodesAudio": "Audio réencodé",
  "method.videoLabel": "Vidéo",
  "method.audioLabel": "Audio",
  "method.evidence": "Preuves : issue {outcome}, mécanisme {mechanism}",
  "flag.yes": "Oui",
  "flag.no": "Non",
  "flag.failed": "Échec",

  // method eligibility + classification
  "method.eligible": "Applicable à ce fichier",
  "method.notEligible": "Non applicable à ce fichier",
  "method.cannotRun": "Cette méthode ne s'applique pas à ce fichier",
  "method.runAll": "Exécuter toutes les méthodes",
  "method.changesTiming": "Modifie le minutage des images",
  "method.changesMetadata": "Modifie les métadonnées",
  "method.reason.codec-not-avc": "Nécessite une vidéo H.264/AVC",
  "method.reason.fps-unsupported": "Nécessite une vidéo à 60 ou 120 i/s",
  "method.reason.timescale-indivisible": "Le minutage de ce fichier ne peut pas être divisé exactement",
  "method.reason.already-has-edit-list": "Ce fichier a déjà une liste de montage",
  "method.reason.unsupported": "Non pris en charge pour ce fichier",
  "method.reason.eligibility-error": "Impossible d'évaluer cette méthode pour ce fichier",
  "method.reason.cancelled": "Interrompue avant le lancement de cette méthode",
  "info.fragmentedNormalized":
    "La source était fragmentée et a été normalisée en MP4 standard avant l'analyse.",

  // method comparison
  "compare.title": "Comparaison des méthodes",
  "compare.desc":
    "Chaque méthode a été exécutée indépendamment à partir de votre fichier d'origine. Résultats de validation locale uniquement.",
  "compare.running": "Exécution des méthodes…",
  "compare.cancel": "Annuler",
  "compare.stage.queued": "En attente",
  "compare.stage.patching": "Préparation…",
  "compare.stage.structural": "Vérification structurelle…",
  "compare.stage.payload": "Vérification du contenu…",
  "compare.stage.audio": "Vérification de l'audio…",
  "compare.stage.decoded": "Décodage des images…",
  "compare.stage.done": "Terminé",
  "compare.status.passed": "Réussi",
  "compare.status.failed": "Échoué",
  "compare.status.unsupported": "Non applicable",
  "compare.status.skipped": "Ignoré",
  "compare.col.status": "État",
  "compare.col.patch": "Temps de préparation",
  "compare.col.structural": "Structure",
  "compare.col.payload": "Contenus",
  "compare.col.frames": "Images",
  "compare.col.audio": "Audio",
  "compare.col.overall": "Global",
  "compare.use": "Utiliser ce résultat",
  "compare.selectHint": "Sélectionnez un résultat pour l'examiner et le télécharger.",
  "compare.noOutput": "Aucun résultat à examiner",
  "result.timingWarning":
    "Cette méthode modifie le minutage déclaré des images ; les lecteurs locaux peuvent afficher la vidéo différemment de la source.",
  "result.localOnly": "Validation locale uniquement. Aucun test TikTok en ligne n'a été effectué.",
  "action.exportReport": "Télécharger le rapport (JSON)",

  // quality report
  "report.title": "Contrôle qualité",
  "report.chip.video": "Vidéo {value}",
  "report.chip.audio": "Audio {value}",
  "report.finding.ok": "Rien à signaler",
  "report.finding.vfr": "Cadence irrégulière détectée",
  "report.finding.metadata": "Dates d'enregistrement ou tags trouvés ; supprimés à la préparation",
  "report.finding.bitrate-high": "Débit très élevé ({value}) ; TikTok le compressera de toute façon",
  "report.finding.bitrate-low": "Débit faible ({value}) pour cette résolution",
  "report.finding.resolution": "Au-dessus de 1080p ; TikTok le réduira",
  "report.finding.bitdepth": "Colorimétrie {value} ; convertie en 8 bits sur TikTok",
  "report.finding.audio-low": "Débit audio faible ({value})",
  "report.finding.gop": "Images clés trop espacées (toutes les {value} images)",

  // prepare options
  "options.title": "Options",
  "option.scrub": "Supprimer dates et tags superflus",
  "option.scrub.desc":
    "Les dates d'enregistrement et métadonnées résiduelles sont retirées du fichier préparé.",
  "option.flatten": "Utiliser une cadence constante",
  "option.flatten.desc":
    "Recommandé si la cadence est irrégulière ; garantit une lecture stable après l'envoi.",

  // buttons
  "action.patch": "Préparer ma vidéo",
  "action.download": "Télécharger ma vidéo",
  "action.downloadHint": "Enregistré sous {name}",
  "action.reset": "Recommencer",
  "action.another": "Traiter une autre vidéo",

  // results
  "result.title": "Votre vidéo est prête",
  "result.subtitle": "Une copie propre, vérifiée et prête à envoyer.",
  "result.stats": "Résumé",
  "result.stat.input": "Taille d'origine",
  "result.stat.output": "Taille après traitement",
  "result.stat.delta": "Différence",
  "result.stat.duration": "Durée",
  "result.highlights": "Ce que vous obtenez",
  "result.highlight.ready": "Cadence d'origine conservée",
  "result.highlight.quality": "Qualité préservée, aucun réencodage",
  "result.highlight.fast": "Optimisé pour un envoi plus rapide",
  "result.highlight.private": "Traité uniquement sur votre appareil",
  "result.integrity.verified": "Fichier source vérifié",
  "result.integrity.failed": "Échec de la vérification : le fichier source a changé. Le téléchargement est désactivé.",
  "result.integrity.unverified": "Impossible de vérifier le fichier source. Le téléchargement est désactivé.",
  "result.section.source": "Source",
  "result.section.method": "Méthode",
  "result.section.validation": "Validation",
  "result.source.resolution": "Résolution",
  "result.source.duration": "Durée",
  "result.source.codec": "Codec vidéo",
  "result.source.audio": "Audio",
  "result.source.container": "Conteneur",
  "result.source.size": "Taille du fichier",
  "result.gate.structural": "Validité structurelle",
  "result.gate.payload": "Médias préservés",
  "result.gate.decoded": "Images décodées vérifiées",
  "result.gate.audio": "Audio préservé",
  "result.validation.total": "Vérifié en {ms} ms",
  "result.status.verified": "VÉRIFIÉ LOCALEMENT",
  "result.status.failed": "VALIDATION ÉCHOUÉE",
  "result.tiktok.notTested":
    "Non testé sur TikTok. Les contrôles locaux ne peuvent pas prouver comment une plateforme traitera ce fichier.",

  // footer
  "footer.privacy":
    "Confidentialité : les vidéos sont traitées entièrement dans votre navigateur. Aucun serveur, aucun envoi, aucune analyse, aucun cookie.",
  "footer.disclaimer": "Non affilié à TikTok ni à ByteDance. À utiliser à vos propres risques.",
  "footer.noCopyright":
    "ToolTik ne modifie ni les empreintes, ni les hachages perceptuels, ni quoi que ce soit lié à la détection de droits d'auteur.",

  // states

  // Peek: the cat's own words and the main flow
  "peek.title": "Donne-moi une vidéo.",
  "peek.sub": "Tu récupères une copie propre que TikTok sait ouvrir. Elle ne quitte jamais ton appareil.",
  "peek.choose": "Choisir une vidéo",
  "peek.drag": "Oui, lâche-la !",
  "peek.look": "Fais voir.",
  "peek.found": "Celle-ci, il faut la mâcher.",
  "peek.capped": "La copie convertie sera en 1080p.",
  "peek.keep": "La garder telle quelle",
  "peek.big": "Elle est grande, celle-là.",
  "peek.big.body": "Ta vidéo est en {size} à {fps} images par seconde. Garde-la ainsi, ou fais une copie 1080p plus rapide à envoyer.",
  "peek.big.keep": "Garder la taille d'origine",
  "peek.big.shrink": "Faire une copie 1080p",
  "peek.work.convert": "Conversion de l'image et du son",
  "peek.work.clean": "Création d'une copie propre",
  "peek.work.check": "Comparaison avec ta vidéo",
  "peek.done": "Tout est à toi.",
  "peek.done.same": "L'image et le son sont exactement les mêmes.",
  "peek.done.converted": "Convertie pour TikTok : {size} à {fps} images par seconde.",
  "peek.saved": "Enregistrée",
  "peek.again": "Une autre vidéo",
  "peek.error": "Celle-ci, je ne peux pas.",
  "peek.unsafe": "La copie n'a pas passé les vérifications, elle ne peut donc pas être téléchargée. Ton fichier d'origine n'a pas changé.",
  "peek.dev": "Prêt quand tu veux.",
  "peek.changed": "Ce qui a changé",
  "peek.before": "Avant",
  "peek.after": "Après",
  "peek.picture": "Image",
  "peek.sound": "Son",
  "peek.tags": "Dates et balises",
  "peek.index": "Index",
  "peek.same": "Intact",
  "peek.now": "{from}, maintenant {to}",
  "peek.tags.removed": "Supprimées",
  "peek.tags.none": "Aucune trouvée",
  "peek.index.moved": "Déplacé au début",
  "peek.index.ok": "Déjà au début",
  "peek.checked": "Vérifié",
  "peek.checks": "Les {n} vérifications sont réussies",
  "peek.upload": "Ensuite, envoie-la comme ça",
  "peek.upload.1": "Ouvre tiktok.com sur un ordinateur.",
  "peek.upload.2": "Active l'envoi en haute qualité si l'option apparaît.",
  "peek.upload.3": "N'ajoute ni musique, ni texte, ni filtre, ni coupe dans TikTok.",
};
