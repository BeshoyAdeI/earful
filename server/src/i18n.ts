/**
 * Messages the server sends to people (errors, update progress), in every language the app speaks.
 * They are kept as keys and translated when sent, so each device gets its own language.
 */

export type Lang = "en" | "pt-BR" | "ar";
type Params = Record<string, string | number>;

const en = {
  invalidPlay: "Invalid listening event.",
  invalidCover: "Invalid cover URL.",
  coverUnavailable: "Could not load cover art.",
  invalidStatsRange: "Invalid listening stats range.",
  discordPaused: "Paused",
  discordYoutube: "Listen on YouTube",
  discordSetting: "Send an enabled setting of true or false.",
  discordSettingsFailed: "Couldn't save the Discord setting.",
  invalidVideoId: "Invalid video ID.",
  emptyQuery: "Type something to search.",
  searchFailed: "Search is unavailable right now ({detail}). Try again in a moment.",
  missingTitle: "Give the song's title.",
  notBackup: "This file isn't a Earful backup.",
  syncLocalOnly: "Phone sync can only be set up on the computer running Earful.",
  newerBackup: "This backup was made by a newer Earful. Update the app to import it.",
  idMismatch: "The ID doesn't match.",
  tracksRequired: "Send a list of tracks.",
  invalidCacheDays: "Choose a valid cache retention period.",
  incompleteAudio: "The audio download was incomplete.",
  invalidGenre: "Invalid genre.",
  invalidOffset: "Invalid position.",
  noLyrics: "No lyrics for this song",
  lyricsUnavailable: "Could not load lyrics.",
  invalidArtist: "Invalid artist.",
  routeNotFound: "Route not found.",
  noFreePort: "No free port between {from} and {to}.",
  invalidTrack: "Invalid track.",
  playlistNotFound: "Playlist not found.",
  playlistNameRequired: "Give the playlist a name.",
  genresUnavailable: "Couldn't load the genres right now. Try again.",
  genreUnavailable: "Couldn't open this genre right now. Try again.",
  genreEmpty: "Nothing found for this genre.",
  artistUnavailable: "Couldn't open this artist right now. Try again.",
  artistNotFound: "Artist not found.",
  albumUnavailable: "Couldn't open this album right now. Try again.",
  albumNotFound: "Album not found.",
  invalidAlbum: "Invalid album.",
  ytdlpMissing: "yt-dlp wasn't found on this computer. Open Settings in Earful to install it.",
  ytdlpTimeout: "yt-dlp took too long to answer.",
  ytdlpCantRun: "Couldn't run yt-dlp ({error}). Open Settings in Earful.",
  botCheck: "YouTube is asking this connection to prove it's not a bot. If you're on a VPN, turn it off and try again.",
  videoUnavailable: "This video isn't available on YouTube.",
  ageRestricted: "Age-restricted video. It needs cookies from a signed-in account.",
  ytdlpFailed: "yt-dlp failed.",
  ytdlpOutdated: "{detail} YouTube may have changed: update yt-dlp in Settings.",
  noAudio: "No audio format available for this video.",
  noVideo: "No playable video format available for this track.",
  noSdVideo: "This video has no combined SD version. Use HD.",
  streamRefused: "YouTube refused the stream (HTTP {status}). Try updating yt-dlp in Settings.",
  noWinget: "yt-dlp wasn't found and winget isn't available. Install it manually: https://github.com/yt-dlp/yt-dlp",
  installingYtdlp: "Installing yt-dlp",
  updatingYtdlp: "Updating yt-dlp",
  directUpdateFailed: "Direct update failed, trying winget",
  downloadingTools: "Downloading yt-dlp and Deno from GitHub",
  alreadyLatest: "Already on the latest version ({version})",
  ytdlpReady: "yt-dlp {version} is ready to use",
  updateFailed: "Couldn't update yt-dlp.",
  toolMissing: "{tool} wasn't found on this computer.",
  downloadFailed: "Downloading {tool} failed (HTTP {status}).",
  ffmpegPackage: "Unexpected FFmpeg package.",
};

export type MsgKey = keyof typeof en;

const pt: Record<MsgKey, string> = {
  invalidPlay: "Registro de escuta inválido.",
  invalidCover: "Endereço da capa inválido.",
  coverUnavailable: "Não foi possível carregar a capa.",
  invalidStatsRange: "Período de estatísticas inválido.",
  discordPaused: "Em pausa",
  discordYoutube: "Ouvir no YouTube",
  discordSetting: "Informe se o Discord deve estar ativado ou desativado.",
  discordSettingsFailed: "Não foi possível salvar a configuração do Discord.",
  invalidVideoId: "ID de vídeo inválido.",
  emptyQuery: "Digite algo para buscar.",
  searchFailed: "A busca está indisponível agora ({detail}). Tente de novo em instantes.",
  missingTitle: "Informe o título da música.",
  notBackup: "Este arquivo não é um backup do Earful.",
  syncLocalOnly: "A sincronização com o celular só pode ser configurada no computador que roda o Earful.",
  newerBackup: "Backup de uma versão mais nova do Earful. Atualize o app para importar.",
  idMismatch: "ID não confere.",
  tracksRequired: "Envie uma lista de faixas.",
  invalidCacheDays: "Escolha um período válido para manter o cache.",
  incompleteAudio: "O download do áudio ficou incompleto.",
  invalidGenre: "Gênero inválido.",
  invalidOffset: "Posição inválida.",
  noLyrics: "Sem letra para esta música",
  lyricsUnavailable: "Não foi possível carregar a letra.",
  invalidArtist: "Artista inválido.",
  routeNotFound: "Rota não encontrada.",
  noFreePort: "Nenhuma porta livre entre {from} e {to}.",
  invalidTrack: "Faixa inválida.",
  playlistNotFound: "Playlist não encontrada.",
  playlistNameRequired: "Dê um nome à playlist.",
  genresUnavailable: "Não foi possível carregar os gêneros agora. Tente de novo.",
  genreUnavailable: "Não foi possível abrir este gênero agora. Tente de novo.",
  genreEmpty: "Nada encontrado para este gênero.",
  artistUnavailable: "Não foi possível abrir este artista agora. Tente de novo.",
  artistNotFound: "Artista não encontrado.",
  albumUnavailable: "Não foi possível abrir este álbum agora. Tente de novo.",
  albumNotFound: "Álbum não encontrado.",
  invalidAlbum: "Álbum inválido.",
  ytdlpMissing: "O yt-dlp não foi encontrado neste computador. Abra Ajustes no Earful para instalar.",
  ytdlpTimeout: "O yt-dlp demorou demais para responder.",
  ytdlpCantRun: "Não foi possível executar o yt-dlp ({error}). Abra Ajustes no Earful.",
  botCheck: "O YouTube está pedindo para esta conexão provar que não é um robô. Se estiver usando VPN, desligue e tente de novo.",
  videoUnavailable: "Vídeo indisponível no YouTube.",
  ageRestricted: "Vídeo com restrição de idade. Requer cookies de uma conta logada.",
  ytdlpFailed: "Falha no yt-dlp.",
  ytdlpOutdated: "{detail} O YouTube pode ter mudado: atualize o yt-dlp em Ajustes.",
  noAudio: "Nenhum formato de áudio disponível para este vídeo.",
  noVideo: "Nenhum formato de vídeo compatível disponível para esta faixa.",
  noSdVideo: "Este vídeo não tem versão SD combinada. Use HD.",
  streamRefused: "O YouTube recusou o stream (HTTP {status}). Tente atualizar o yt-dlp em Ajustes.",
  noWinget: "yt-dlp não encontrado e o winget não está disponível. Instale manualmente: https://github.com/yt-dlp/yt-dlp",
  installingYtdlp: "Instalando yt-dlp",
  updatingYtdlp: "Atualizando yt-dlp",
  directUpdateFailed: "Atualização direta falhou, tentando pelo winget",
  downloadingTools: "Baixando yt-dlp e Deno do GitHub",
  alreadyLatest: "Já está na versão mais recente ({version})",
  ytdlpReady: "yt-dlp {version} pronto para uso",
  updateFailed: "Não foi possível atualizar o yt-dlp.",
  toolMissing: "{tool} não encontrado neste computador.",
  downloadFailed: "Download de {tool} falhou (HTTP {status}).",
  ffmpegPackage: "Pacote do FFmpeg inesperado.",
};

const ar: Record<MsgKey, string> = {
  invalidPlay: "حدث الاستماع مش صحيح.",
  invalidCover: "رابط الغلاف مش صحيح.",
  coverUnavailable: "معرفناش نحمّل الغلاف.",
  invalidStatsRange: "فترة الإحصائيات مش صحيحة.",
  discordPaused: "واقف مؤقتًا",
  discordYoutube: "اسمع على YouTube",
  discordSetting: "ابعت قيمة التفعيل: true أو false.",
  discordSettingsFailed: "معرفناش نحفظ إعداد Discord.",
  invalidVideoId: "معرّف الفيديو مش صحيح.",
  emptyQuery: "اكتب أي حاجة عشان تدوّر.",
  searchFailed: "البحث مش شغال دلوقتي ({detail}). جرّب تاني بعد شوية.",
  missingTitle: "اكتب اسم الأغنية.",
  notBackup: "الملف ده مش نسخة احتياطية من Earful.",
  syncLocalOnly: "مزامنة الموبايل بتتظبط بس من الكمبيوتر اللي شغّال عليه Earful.",
  newerBackup: "النسخة الاحتياطية دي من إصدار أحدث من Earful. حدّث التطبيق عشان تستورد منها.",
  idMismatch: "المعرّف مش مطابق.",
  tracksRequired: "ابعت قايمة أغاني.",
  invalidCacheDays: "اختار مدة صحيحة لحفظ الكاش.",
  incompleteAudio: "تحميل الصوت ماكملش.",
  invalidGenre: "النوع مش صحيح.",
  invalidOffset: "المكان مش صحيح.",
  noLyrics: "مفيش كلمات للأغنية دي",
  lyricsUnavailable: "معرفناش نحمّل الكلمات.",
  invalidArtist: "الفنان مش صحيح.",
  routeNotFound: "المسار مش موجود.",
  noFreePort: "مفيش بورت فاضي بين {from} و{to}.",
  invalidTrack: "الأغنية مش صحيحة.",
  playlistNotFound: "البلاي ليست مش موجودة.",
  playlistNameRequired: "اكتب اسم للبلاي ليست.",
  genresUnavailable: "معرفناش نحمّل الأنواع دلوقتي. جرّب تاني.",
  genreUnavailable: "معرفناش نفتح النوع ده دلوقتي. جرّب تاني.",
  genreEmpty: "مفيش حاجة للنوع ده.",
  artistUnavailable: "معرفناش نفتح الفنان ده دلوقتي. جرّب تاني.",
  artistNotFound: "الفنان مش موجود.",
  albumUnavailable: "معرفناش نفتح الألبوم ده دلوقتي. جرّب تاني.",
  albumNotFound: "الألبوم مش موجود.",
  invalidAlbum: "الألبوم مش صحيح.",
  ytdlpMissing: "yt-dlp مش موجود على الكمبيوتر ده. افتح الإعدادات في Earful عشان تنزّله.",
  ytdlpTimeout: "yt-dlp اتأخر قوي في الرد.",
  ytdlpCantRun: "معرفناش نشغّل yt-dlp ({error}). افتح الإعدادات في Earful.",
  botCheck: "YouTube بيطلب من الاتصال ده يثبت إنه مش روبوت. لو شغّال VPN اقفله وجرّب تاني.",
  videoUnavailable: "الفيديو ده مش متاح على YouTube.",
  ageRestricted: "الفيديو ده مقيّد بالسن. محتاج كوكيز من حساب مسجّل دخول.",
  ytdlpFailed: "yt-dlp فشل.",
  ytdlpOutdated: "{detail} ممكن YouTube يكون اتغيّر: حدّث yt-dlp من الإعدادات.",
  noAudio: "مفيش صيغة صوت متاحة للفيديو ده.",
  noVideo: "مفيش صيغة فيديو تتشغّل للأغنية دي.",
  noSdVideo: "الفيديو ده مالوش نسخة SD مدمجة. استخدم HD.",
  streamRefused: "YouTube رفض البث (HTTP {status}). جرّب تحدّث yt-dlp من الإعدادات.",
  noWinget: "yt-dlp مش موجود وwinget مش متاح. نزّله بنفسك: https://github.com/yt-dlp/yt-dlp",
  installingYtdlp: "بنثبّت yt-dlp",
  updatingYtdlp: "بنحدّث yt-dlp",
  directUpdateFailed: "التحديث المباشر فشل، هنجرّب winget",
  downloadingTools: "بنحمّل yt-dlp وDeno من GitHub",
  alreadyLatest: "عندك آخر إصدار ({version})",
  ytdlpReady: "yt-dlp {version} جاهز للاستخدام",
  updateFailed: "معرفناش نحدّث yt-dlp.",
  toolMissing: "{tool} مش موجود على الكمبيوتر ده.",
  downloadFailed: "تحميل {tool} فشل (HTTP {status}).",
  ffmpegPackage: "حزمة FFmpeg مش متوقعة.",
};

const CATALOG: Record<Lang, Record<MsgKey, string>> = { en, "pt-BR": pt, ar };

/** A message translated when it is sent: a key plus the values for its {placeholders}. */
export interface Msg {
  key: MsgKey;
  params?: Params;
}

/** Something to show a person: a message to translate, or text that needs none (tool output). */
export type Text = Msg | string;

export const msg = (key: MsgKey, params?: Params): Msg => ({ key, params });

export function tr(lang: Lang, text: Text): string {
  if (typeof text === "string") return text;
  return CATALOG[lang][text.key].replace(/\{(\w+)\}/g, (all, name: string) => String(text.params?.[name] ?? all));
}

export const isLang = (v: unknown): v is Lang => v === "en" || v === "pt-BR" || v === "ar";

/** The language a request asked for. The app always says; anything else (media elements, curl) gets English. */
export function langOf(req: { headers: Record<string, string | string[] | undefined> }): Lang {
  const asked = req.headers["x-earful-lang"];
  return isLang(asked) ? asked : "en";
}

/** The code YouTube Music uses for its own words (genre names, artist bios). */
export const youtubeLang = (lang: Lang) => (lang === "pt-BR" ? "pt" : lang === "ar" ? "ar" : "en");
