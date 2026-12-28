import type { Dictionary } from "./en";

const pl: Dictionary = {
  tagline: "Agent AI dla Windows",
  ui: {
    language: "Język",
    skip: "Przejdź do treści",
    menu: "Otwórz menu",
    close: "Zamknij",
    pause: "Wstrzymaj film",
    play: "Odtwórz film",
  },
  nav: {
    how: "Jak to działa",
    safety: "Bezpieczeństwo",
    pricing: "Cena",
    about: "O nas",
    faq: "Pytania",
  },
  actions: {
    download: "Pobierz Nero",
    send: "Wyślij link na mój komputer",
    seeHow: "Zobacz, jak to działa",
  },
  hero: {
    titleA: "Podaj cel.",
    titleB: "Nero zrobi resztę.",
    body: "Agent AI na Twój komputer z Windows. Pracuje z plikami, aplikacjami i kodem, a przed ryzykownym działaniem pyta o zgodę.",
    film: "Przygotowany pokaz, przyspieszony. Wynik zależy od wybranego modelu AI.",
  },
  examples: {
    label: "O co możesz poprosić",
    items: [
      ["Zrobić prezentację", "Podaj temat. Nero napisze slajdy i odda gotowy plik PowerPoint."],
      ["Naprawić błąd", "Nero znajdzie błędny wiersz, pokaże zmianę i uruchomi testy."],
      ["Wyjaśnić to, co na ekranie", "Zaznacz tekst i naciśnij Alt+G. Nero od razu go wyjaśni, przetłumaczy lub skróci."],
    ],
  },
  how: {
    label: "Jak to działa",
    title: "Ty prosisz, Nero pracuje, Ty decydujesz",
    items: [
      ["Powiedz, czego potrzebujesz", "Napisz tak, jak do kolegi z pracy. Nie trzeba uczyć się żadnych poleceń."],
      ["Najpierw zobacz plan", "Nero dzieli zadanie na kroki i pokazuje, który właśnie wykonuje."],
      ["Ryzykowne kroki zatwierdzasz Ty", "Usuwanie, wysyłanie, instalowanie i polecenia terminala czekają na Twoje kliknięcie. Stop lub Esc od razu przerywa pracę."],
      ["Sprawdź albo cofnij", "Przed zmianą plików Nero zapisuje punkt przywracania, a potem sprawdza wynik. Wszystko można cofnąć jednym krokiem."],
    ],
  },
  code: {
    title: "Pliki, kod i agent w jednym oknie",
    body: "Nero Code otwiera Twój projekt, czyta go, zmienia właściwe wiersze i uruchamia polecenia. Strona, którą tworzysz, jest tuż obok czatu.",
    points: [
      ["Lista plików", "Cały projekt przed oczami, każdy plik o jedno kliknięcie dalej."],
      ["Edytor", "Każdy wiersz zmieniony przez agenta jest zaznaczony."],
      ["Terminal", "Nero pyta, zanim uruchomi polecenie."],
      ["Wynik", "Gotową stronę widzisz w tym samym oknie."],
    ],
    cli: ["Także w dowolnym terminalu", "Wpisz nero w VS Code lub dowolnym terminalu, a agent uruchomi się w bieżącym folderze."],
    connect: ["Z Twoimi usługami", "Podłącz GitHub, Notion, Slack, bazy danych i własne serwery MCP."],
  },
  browser: {
    title: "Przeglądarka dla Windows oparta na Chromium",
    body: "Nero Browser działa na tym samym silniku co Chrome i Edge, więc znane strony otwierają się jak zwykle. To osobna aplikacja, instalowana razem z Nero AI.",
  },
  safety: {
    title: "Dokąd trafiają Twoje dane",
    items: [
      ["Model lokalny", "Z Ollama wszystko jest przetwarzane na Twoim komputerze."],
      ["Model online", "Zapytanie trafia tylko do dostawcy, którego wybierzesz, i dopiero po dodaniu klucza."],
      ["Hasła i klucze", "Klucze SSH, pliki z danymi logowania i pola haseł są dla agenta zamknięte."],
      ["Izolacja", "Jeśli chcesz, polecenia działają w odizolowanym środowisku: bez sieci i tylko w folderze projektu."],
    ],
  },
  setup: {
    title: "Zacznij w trzech krokach",
    steps: [
      ["Pobierz i zainstaluj", "Nero i Nero Browser są w jednym instalatorze dla Windows."],
      ["Podłącz model", "Zainstaluj Ollama i pobierz model albo wklej własny klucz API."],
      ["Daj zadanie", "Otwórz Chat lub Agent i napisz, czego potrzebujesz."],
    ],
    note: "Modele AI nie są częścią instalatora. Dostawcy online mogą pobierać opłaty za swoje.",
    youtube: "Zobacz Nero w akcji na YouTube",
  },
  pricing: {
    title: "Zacznij za darmo",
    soonBody: "Dziś Nero jest darmowy. Plan Pro ruszy wkrótce.",
    freePoints: ["Czat, agent i widżet", "Model lokalny lub własny klucz API", "Nero Browser instaluje się razem z nim"],
    proPoints: ["Wszystko, co w Free", "Nero Code: edytor (IDE) i terminal", "Wspierasz rozwój Nero"],
    per: "miesięcznie",
    soon: "Wkrótce",
    soonNote: "Płatność za Pro nie jest jeszcze dostępna. Gdy ruszy, zapłacisz przez Kaspi; nic nie jest pobierane automatycznie.",
    soonAnswer:
      "Tak, dziś Nero można pobrać i używać za darmo. Wkrótce pojawi się plan Pro za {price} miesięcznie. Modele AI i zewnętrzne API mogą mieć własne koszty.",
  },
  about: {
    title: "Tworzymy agenta, który wykonuje pracę na komputerze",
    body: "Nero nie tylko odpowiada: pracuje z plikami, terminalem i aplikacjami, a przed ryzykownym działaniem pyta o zgodę. Interfejs jest po kazachsku, rosyjsku i angielsku.",
    cards: [
      ["Cel", "Pomocnik, któremu każdy może dać zadanie w swoim języku i dostać gotowy wynik."],
      ["Model biznesowy", "Pobranie i podstawowe funkcje są darmowe. Plan Pro kosztuje {price} miesięcznie."],
      ["Dziś", "Wersję demo Nero 1.0.0 dla Windows można pobrać z tej strony."],
      ["Dalej", "Model działający bez klucza zaraz po zalogowaniu, dokumenty biurowe i wersja internetowa."],
    ],
    team: "Zespół",
    founder: "Założyciel",
    contact: "Kontakt",
  },
  faq: {
    title: "Pytania i odpowiedzi",
    free: "Czy Nero jest darmowy?",
    terminal: ["Czy mogę używać go w terminalu?", "Tak. Po instalacji otwórz nowe okno terminala lub VS Code i wpisz nero."],
    items: [
      ["Czy działa bez internetu?", "Tak, z lokalnym modelem w Ollama. Wyszukiwanie w sieci i modele online wymagają połączenia."],
      ["Czy modele AI są w zestawie?", "Nie. Zainstaluj Ollama i pobierz model albo podłącz dostawcę online własnym kluczem."],
      ["Jaki Windows jest potrzebny?", "64-bitowy Windows 10 lub 11. Wersji na Maca i Linuksa jeszcze nie ma."],
      [
        "Dlaczego Windows ostrzega przy instalacji?",
        "Instalator nie ma jeszcze podpisu cyfrowego, więc Windows go nie rozpoznaje. Pobieraj go tylko z tej strony lub z naszej strony na GitHubie i porównaj kod SHA-256 z opublikowanym tam.",
      ],
      [
        "Czy Nero może działać bez mojej zgody?",
        "Domyślnie pyta przed usuwaniem, wysyłaniem, instalowaniem i poleceniami terminala. Jest też przełącznik Auto-approve, który możesz włączyć tylko Ty.",
      ],
      ["Jakie są języki?", "Ta strona jest w 27 językach. Interfejs Nero 1.0.0 jest po kazachsku, rosyjsku i angielsku."],
      ["Gdzie są przechowywane moje klucze API?", "Na Twoim komputerze, oddzielnie od ustawień czatu."],
    ],
  },
  final: "Daj Nero pierwsze zadanie",
  footer: {
    follow: "Obserwuj nas",
    privacy: "Prywatność",
  },
  privacy: {
    app: "W Nero: z lokalnym modelem wszystko jest przetwarzane na Twoim komputerze. Wyszukiwanie w sieci i modele online działają dopiero po ich włączeniu. Klucze API są przechowywane oddzielnie od ustawień czatu.",
    site: "Na tej stronie: bez analityki i bez reklam. Wybrany język jest zapisywany w Twojej przeglądarce, a czcionki wczytują się z Google Fonts.",
  },
  alt: {
    film: "Krótki film: Nero tworzy stronę kwiaciarni, przygotowuje slajdy, naprawia błąd i robi zrzut ekranu",
    slides: "Slajdy biznesplanu kwiaciarni przygotowane przez Nero",
    fix: "Poprawka kodu w Nero: jeden wiersz usunięty, jeden dodany, testy zaliczone",
    explain: "Panel Nero wyjaśnia zaznaczony wiersz raportu kwartalnego",
    goal: "Prośba do Nero: zrób stronę dla mojej kwiaciarni",
    plan: "Plan strony w Nero w czterech krokach",
    approval: "Nero prosi o zgodę na sterowanie komputerem, przyciski Approve i Reject",
    checks: "Zmieniony plik i zaliczony test w Nero",
    window: "Okno Nero Code: czat, gotowa strona kawiarni i lista plików",
    cli: "Nero w terminalu na prośbę wycisza laptopa",
    browser: "Nowa karta w Nero Browser",
  },
};

export default pl;
