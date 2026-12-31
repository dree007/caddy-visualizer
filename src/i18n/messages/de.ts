import type { Messages } from "./en";

type P = Record<string, string | number>;
const plural = (n: number, one: string, many: string) =>
  `${n} ${n === 1 ? one : many}`;

const daysLeft = (n: number) =>
  n < 0
    ? `seit ${plural(-n, "Tag", "Tagen")} abgelaufen`
    : n === 0
      ? "läuft heute ab"
      : `noch ${plural(n, "Tag", "Tage")}`;

export const de: Messages = {
  app: {
    name: "Caddy Visualizer",
    shortName: "Caddy",
    description: "Verwaltung und Beobachtung eines Caddy-Servers",
    brandHome: "Caddy Visualizer – Dashboard",
  },
  nav: {
    main: "Hauptnavigation",
    skip: "Zum Inhalt springen",
    dashboard: {
      label: "Dashboard",
      short: "Übersicht",
      intro: "Die letzten 24 Stunden und deine Sites auf einen Blick.",
    },
    metrics: {
      label: "Metrics",
      short: "Metrics",
      intro: "Requests, Statuscodes und Antwortzeiten aus Caddys Access-Log.",
    },
    logs: {
      label: "Logs",
      short: "Logs",
      intro: "Einzelne Requests, die neuesten zuerst.",
    },
    config: {
      label: "Caddy Config",
      short: "Config",
      intro: "Deine Caddyfile und die Formular-Sites, gemeinsam angewendet.",
    },
    certificates: {
      label: "Zertifikate",
      short: "Zertifikate",
      intro: "TLS-Zertifikate, die deine Sites über HTTPS ausliefern.",
    },
    settings: {
      label: "Settings",
      short: "Settings",
      intro:
        "Verbindung zu Caddy, Einlesen der Logs und persönliche Einstellungen.",
    },
  },
  account: {
    menu: (user) => `Konto von ${user}`,
    signedInAs: "Angemeldet als",
    appearance: "Darstellung",
    system: "System",
    light: "Hell",
    dark: "Dunkel",
    language: "Sprache",
    design: "Design",
    logout: "Abmelden",
    settings: "Darstellung und Sprache",
    install: "Als App installieren",
    installIos: "In Safari: Teilen, dann „Zum Home-Bildschirm“.",
    installManual:
      "Im Browsermenü „App installieren“ wählen; in Safari: Datei → „Zum Dock hinzufügen“.",
  },
  languages: { en: "English", de: "Deutsch" },
  common: {
    pageNotFound: {
      title: "Seite nicht gefunden",
      text: "Diese Seite gibt es nicht. Prüfe die Adresse oder gehe zurück zur Übersicht.",
    },
    backToOverview: "Zur Übersicht",
    cancel: "Abbrechen",
    delete: "Löschen",
    deleting: "Löschen …",
    saving: "Speichern …",
    edit: "Bearbeiten",
    retry: "Erneut versuchen",
    applying: "Wird angewendet …",
    dismiss: "Hinweis schließen",
    none: "Noch keine",
    notConfigured:
      "Die Caddy-Anbindung ist nicht konfiguriert (CADDY_ADMIN_URL).",
  },
  login: {
    title: "Anmelden",
    subtitle: "Melde dich mit deinem Admin-Konto an.",
    username: "Benutzername",
    password: "Passwort",
    submit: "Anmelden",
    submitting: "Anmelden …",
    invalid: "Benutzername oder Passwort ist falsch.",
    throttled:
      "Zu viele fehlgeschlagene Anmeldeversuche. Bitte in einigen Minuten erneut versuchen.",
    missing: "Bitte Benutzername und Passwort eingeben.",
    insecureHttp:
      "Diese Seite ist über unverschlüsseltes HTTP geöffnet. Browser behalten das sichere Login-Cookie nur auf localhost, die Anmeldung scheitert hier deshalb. Öffne sie über HTTPS oder setze ALLOW_INSECURE_LAN_HTTP=true in der .env neben der compose.yaml (nur in vertrauenswürdigen Netzen) und starte neu.",
  },
  dashboard: {
    title: "Dashboard",
    loading: "Dashboard wird geladen …",
    errorTitle: "Das Dashboard konnte nicht geladen werden",
    errorText:
      "Die Verkehrsdaten konnten nicht geladen werden. Bitte versuche es erneut. Details stehen im Server-Log.",
    sitesHeading: "Sites in Caddy",
    sitesLive: "Live aus der laufenden Konfiguration",
    sitesCount: (n) =>
      `${plural(n, "Site", "Sites")}, live aus der laufenden Konfiguration`,
    noSitesTitle: "Caddy bedient keine Sites.",
    noSitesText:
      "Lege unter Config eine Site an oder trage sie in der Caddyfile ein.",
    last24h: "Letzte 24 Stunden",
    allMetrics: "Alle Metriken",
    noTrafficTitle: "Noch keine Zugriffsdaten",
    noTrafficText:
      "Sobald Caddys Access Log eingelesen wird, siehst du hier Requests, Traffic und Statuscodes.",
    requestsPerHour: "Requests pro Stunde",
    certificatesHeading: "Zertifikate",
    allCertificates: "Alle Zertifikate",
    chartLegend: "Rote Punkte: Zeiträume mit Serverfehlern, Größe nach Anzahl",
    headline: "Wohin Caddy weiterleitet",
    lead: {
      "24h": "Die Linienstärke zeigt die Requests der letzten 24 Stunden.",
      "7d": "Die Linienstärke zeigt die Requests der letzten 7 Tage.",
      "30d": "Die Linienstärke zeigt die Requests der letzten 30 Tage.",
    },
    revision: (n) => `Caddy läuft Revision #${n}.`,
    schematic: {
      hosts: "Hostnamen",
      proxy: "Reverse Proxy",
      upstreams: "Upstreams",
      requests: (n) => `${n} Requests`,
      errors: (n) => `${n} × 5xx`,
      moreHosts: (n) => (n === 1 ? "1 weiterer Host" : `${n} weitere Hosts`),
      moreUpstreams: (n) =>
        n === 1 ? "1 weiterer Upstream" : `${n} weitere Upstreams`,
      alt: (hosts, upstreams, requests) =>
        `${plural(hosts, "Hostname", "Hostnamen")} laufen über Caddy zu ${plural(upstreams, "Upstream", "Upstreams")}, insgesamt ${requests} Requests.`,
      altRow: (name, requests, errors) =>
        `${name}: ${requests} Requests${errors ? `, ${errors}` : ""}`,
      estimated:
        "Wo das Access Log keinen Upstream nennt, werden die Requests eines Hosts gleichmäßig auf seine konfigurierten Upstreams verteilt.",
      noUpstreams:
        "Für diese Hosts ist noch kein Upstream bekannt. Proxy-Sites zeigen ihre Ziele hier.",
      clipped:
        "Daten pro Upstream werden 14 Tage aufbewahrt: Linienstärke und 5xx-Marken der Upstreams zeigen höchstens die letzten 14 Tage, die Hostzahlen den gewählten Zeitraum.",
    },
    events: {
      heading: "Letzte Ereignisse",
      empty: "Noch keine Ereignisse.",
      serverErrors: "Serverfehler (5xx)",
      serverErrorsDetail: (period, n) => `${period}, ${n} Requests`,
      revisionApplied: (n) => `Revision #${n} angewendet`,
      revisionFailed: (n) => `Revision #${n} fehlgeschlagen`,
      revisionOpen: (n) => `Revision #${n} nicht abgeschlossen`,
      logRead: "Access-Log eingelesen",
      logReadDetail: (when, n) => `${when}, ${n} neue Einträge`,
    },
    statusPerHost: {
      heading: "Statuscodes pro Host",
      host: "Host",
      distribution: "Verteilung",
      errors4xx: "4xx",
      errors5xx: "5xx",
      more: (n) => `${n} weitere Hosts in den Metriken`,
    },
  },
  certificates: {
    title: "Zertifikate",
    summary: {
      valid: "Gültig",
      expiring: "Laufen bald ab",
      problems: "Abgelaufen oder fehlerhaft",
    },
    statuses: {
      valid: "Gültig",
      expiring: "Läuft bald ab",
      expired: "Abgelaufen",
      invalid: "Ungültig",
      unreachable: "Nicht erreichbar",
      "not-checked": "Nicht geprüft",
      "not-applicable": "Nicht anwendbar",
    },
    reasons: {
      wildcard:
        "Wildcard-Eintrag: kein Hostname, zu dem sich verbinden lässt. Konkrete Hostnamen dieser Domain werden einzeln geprüft.",
      ip: "IP-Adresse: Zertifikate werden nur für Hostnamen geprüft.",
      "not-a-hostname": "Kein vollständiger DNS-Hostname (z. B. localhost).",
      http: "Wird nur über einfaches HTTP ausgeliefert.",
      blocked: "Wegen seiner Adresse nicht geprüft.",
    },
    checkNow: "Jetzt prüfen",
    checking: "Prüfe …",
    lastRun: (time: string) => `Zuletzt geprüft ${time}`,
    neverRun: "Noch nicht geprüft",
    runningNote: "Eine Prüfung läuft; die Ergebnisse erscheinen danach.",
    observedNote:
      "Zeigt das Zertifikat, das der jeweilige Endpunkt auf Port 443 ausliefert, von diesem Server aus gesehen. Es muss nicht das sein, das der lokale Caddy verwaltet, z. B. hinter einem anderen Proxy oder bei Split-DNS.",
    caddyUnreachable: "Angezeigt werden die zuletzt gespeicherten Ergebnisse.",
    emptyTitle: "Keine Hostnamen zu prüfen",
    emptyText:
      "Sobald Caddy Sites über HTTPS ausliefert, erscheinen ihre Zertifikate hier.",
    listLabel: "Hostnamen und ihre Zertifikate",
    details: (host: string) => `Details zu ${host}`,
    daysLeft,
    /** Remaining time; hours below one day. */
    timeLeft: (ms, days) =>
      ms > 0 && ms < 86_400_000
        ? ms < 3_600_000
          ? "noch < 1 Std."
          : `noch ${Math.floor(ms / 3_600_000)} Std.`
        : daysLeft(days),
    fields: {
      status: "Status",
      issuer: "Aussteller",
      subject: "Inhaber",
      validFrom: "Gültig ab",
      validTo: "Gültig bis",
      daysLeft: "Verbleibend",
      sans: "Alternative Namen (SANs)",
      address: "Geprüfte Adresse",
      fingerprint: "SHA-256-Fingerabdruck",
      lastSuccess: "Letzte erfolgreiche Prüfung",
      lastAttempt: "Letzter Prüfversuch",
      problem: "Problem",
    },
    never: "Nie",
    loading: "Zertifikate werden geladen …",
    errorTitle: "Zertifikate konnten nicht geladen werden",
    errorText:
      "Die gespeicherten Ergebnisse sind gerade nicht verfügbar. Details stehen im Server-Log.",
    privateHelp:
      "Interne Sites (Split-DNS, private Adressen) werden nur für Domains geprüft, die in CERT_CHECK_PRIVATE_DOMAINS stehen.",
    charts: {
      statusTitle: "Status",
      expiryTitle: "Verbleibende Gültigkeit",
      expiryNote: (critical, warning, criticalPercent, warningPercent) =>
        `Nächster Ablauf zuerst. Markierungen je Zertifikat bei ${criticalPercent} % und ${warningPercent} % der Laufzeit, höchstens ${critical} und ${warning} Tage vor Ablauf.`,
      expiryEmpty:
        "Noch keine Ablaufdaten: Sie erscheinen nach der ersten erfolgreichen Prüfung.",
      today: "Heute",
      days: (n) => plural(n, "Tag", "Tage"),
    },
  },
  runningSites: {
    https: "HTTPS",
    http: "HTTP",
    noTarget: "Keine Weiterleitung erkannt",
    form: "Formular",
    manual: "Manuell",
    login: "Login",
    edit: (host) => `${host} bearbeiten`,
    proxy: (upstreams) => `→ ${upstreams}`,
    files: (root) => (root ? `Dateien aus ${root}` : "Dateien"),
    redirect: (status, location) => `Umleitung (${status}) nach ${location}`,
    respond: (status) => `Feste Antwort (${status})`,
  },
  metrics: {
    title: "Metrics",
    loading: "Metriken werden geladen …",
    errorTitle: "Metriken konnten nicht geladen werden",
    errorText:
      "Die Metriken konnten nicht geladen werden. Bitte versuche es erneut. Details stehen im Server-Log.",
    range: "Zeitraum",
    ranges: { "24h": "24 Stunden", "7d": "7 Tage", "30d": "30 Tage" },
    host: "Host",
    allHosts: "Alle Hosts",
    requestsPerHour: "Requests pro Stunde",
    requestsPerDay: "Requests pro Tag",
    emptyTitle: "Noch keine Zugriffsdaten",
    emptyText:
      "Metriken entstehen aus Caddys Access Log. Trage in den Sites import access_log ein (siehe README).",
    tiles: {
      requests: "Requests",
      traffic: "Traffic",
      serverErrors: "Serverfehler (5xx)",
      avgTime: "Ø Antwortzeit",
      requestCount: (n) => `${n} Requests`,
      max: (value) => `max. ${value}`,
    },
    trend: {
      new: "neu",
      versus: {
        "24h": "ggü. vorherigen 24 h",
        "7d": "ggü. vorherigen 7 Tagen",
        "30d": "ggü. vorherigen 30 Tagen",
      },
    },
    chart: {
      bar: (label, requests, errors) =>
        `${label}: ${requests} Requests, ${errors} Serverfehler`,
      requests: (n) => `${n} Requests`,
      errors: (n) => `${n} Serverfehler`,
      asTable: "Als Tabelle",
      period: "Zeitraum",
      requestsColumn: "Requests",
      errorsColumn: "Serverfehler",
      errorMarks:
        "Punkte: Stunden mit Serverfehlern, Größe nach Anzahl. Alle Werte in der Tabelle.",
      hourLabel: (label) => `${label} Uhr`,
    },
    status: {
      heading: "Statuscodes",
      empty: "Keine Requests im Zeitraum.",
      "2xx": "Erfolgreich",
      "3xx": "Umleitung",
      "4xx": "Client-Fehler",
      "5xx": "Server-Fehler",
      intro:
        "Wie sich die Antworten verteilen und wie jede Klasse und jeder Code über die Zeit verlief.",
      classesHeading: "Nach Klasse über die Zeit",
      classesNote: "Jedes Diagramm hat seine eigene Skala.",
      codesHeading: "Nach Statuscode",
      peak: (value: string) => `Spitze ${value}`,
      share: (value: string) => `${value} von allen`,
      seriesLabel: (name: string, total: string, peak: string) =>
        `${name}: ${total} Requests, Spitze ${peak} pro Zeitraum`,
      code: "Code",
      meaning: "Bedeutung",
      requests: "Requests",
      shareColumn: "Anteil",
      peakColumn: "Spitze",
      moreCodes: (n: number) =>
        n === 1
          ? "1 weiterer Code in der Tabelle"
          : `${n} weitere Codes in der Tabelle`,
    },
    upstreams: {
      heading: "Traffic pro Upstream",
      intro:
        "Welcher Upstream jede Anfrage beantwortet hat, gemessen aus Caddys Access-Log.",
      window: (from: string, to: string) => `Gemessen ${from} – ${to}`,
      clipped: "Daten pro Upstream werden 14 Tage aufbewahrt.",
      weightsNote:
        "Gewichtungen sind Konfiguration, kein gemessener Traffic; die Anteile sind gemessen.",
      empty:
        "In diesem Zeitraum gibt es noch keine Anfragen mit Upstream-Angabe. Caddy erfasst sie, sobald die Site Lastverteilung nutzt und access_log importiert.",
      upstream: "Upstream",
      health: "Zustand",
      requests: "Anfragen",
      share: "Anteil",
      errors: "5xx",
      avgTime: "Ø Zeit",
      weight: "Gewichtung (Konfig.)",
      overTime: "Verlauf",
      states: {
        healthy: "Gesund",
        unhealthy: "Ungesund",
        disabled: "Deaktiviert",
        unknown: "Unbekannt",
      },
      notConfigured: "nicht mehr konfiguriert",
      notProxied: "Kein Upstream",
      notProxiedHint:
        "Anfragen, die kein Upstream beantwortet hat: vor dem Weiterleiten abgelehnt (z. B. Basic Auth) oder keiner verfügbar.",
      healthNote:
        "Zustand, wie Caddy ihn gerade sieht (Caddy aktualisiert alle 10 s).",
      healthUnavailable:
        "Zustand unbekannt: Caddys Metriken konnten nicht gelesen werden.",
      seriesLabel: (name: string, total: string) =>
        `${name}: ${total} Anfragen im Verlauf`,
    },
    sourceIps: {
      heading: "Top-Quell-IPs",
      intro:
        "Welche Adressen die meisten Anfragen an jeden Host geschickt haben, gemessen aus Caddys Access-Log.",
      window: (from: string, to: string) => `Gemessen ${from} – ${to}`,
      clipped: "Quell-IPs werden 14 Tage aufbewahrt.",
      empty: "Keine Anfragen in diesem Zeitraum.",
      ip: "Quell-IP",
      requests: "Anfragen",
      share: "Anteil am Host",
      hostRequests: (n: string) => `${n} Anfragen`,
      unknown: "Unbekannt (nicht geloggt)",
      showLogs: (ip: string, host: string) => `Logs von ${ip} für ${host}`,
      moreHosts: (n: number) =>
        `${n} ${n === 1 ? "weiterer Host" : "weitere Hosts"}: im Host-Filter auswählen.`,
    },
    hosts: {
      heading: "Hosts",
      empty: "Keine Requests im Zeitraum.",
      host: "Host",
      requests: "Requests",
      traffic: "Traffic",
      errors: "5xx",
      avgTime: "Ø Zeit",
    },
  },
  logs: {
    title: "Logs",
    loading: "Logs werden geladen …",
    errorTitle: "Logs konnten nicht geladen werden",
    errorText:
      "Die Logs konnten nicht geladen werden. Bitte versuche es erneut. Details stehen im Server-Log.",
    filter: "Logs filtern",
    host: "Host",
    status: "Status",
    code: "Code",
    codePlaceholder: "z. B. 404",
    all: "Alle",
    pathContains: "Pfad enthält",
    sourceIp: "Quell-IP",
    sourceIpPlaceholder: "z. B. 192.168.",
    sourceIpHint:
      "Eine vollständige Adresse findet genau diese, ein Teil (z. B. 192.168.) alle Adressen, die ihn enthalten.",
    sourceIpUnknown: "unbekannt",
    apply: "Filtern",
    reset: "Zurücksetzen",
    noMatchTitle: "Keine passenden Einträge",
    noMatchText:
      "Für diese Filter gibt es in den letzten 14 Tagen keine Requests.",
    emptyTitle: "Noch keine Logs verfügbar",
    emptyText:
      "Hier erscheinen Caddy-Zugriffe der letzten 14 Tage, sobald das Access Log eingelesen wird (siehe README).",
    time: "Zeit",
    request: "Request",
    duration: "Dauer",
    size: "Größe",
    older: "Ältere Einträge",
  },
  settings: {
    title: "Settings",
    loading: "Einstellungen werden geladen …",
    errorTitle: "Die Einstellungen konnten nicht geladen werden",
    errorText:
      "Die Einstellungen konnten nicht geladen werden. Bitte versuche es erneut. Details stehen im Server-Log.",
    proxyAuth:
      "Authentifizierung wird durch einen externen Reverse Proxy übernommen.",
    appearance: {
      heading: "Darstellung",
      description:
        "Hell, dunkel oder wie dein System. Die Wahl gilt in beiden Designs.",
      systemHint: "Wie dein Betriebssystem.",
      lightHint: "Helle Flächen, dunkle Schrift.",
      darkHint: "Dunkle Flächen, helle Schrift.",
    },
    design: {
      heading: "Design",
      description:
        "Wähle, wie Caddy Visualizer aussieht. Hell und Dunkel funktionieren in beiden Designs und werden getrennt eingestellt.",
      classic: "Klassisch",
      classicHint: "Graphit auf Weiß, Farbe nur für Abweichungen.",
      schematic: "Schaltplan",
      schematicHint: "Kühles Grau-Weiß, Navy und Petrol, wie ein Schaltplan.",
    },
    language: {
      heading: "Sprache",
      description:
        "Sprache der Oberfläche. Uhrzeiten und Zahlen folgen der Sprache.",
    },
    install: {
      heading: "Installation",
      description:
        "Installiere Caddy Visualizer auf diesem Gerät. Die App läuft dann ohne Adress- und Browserleisten.",
    },
    session: {
      heading: "Sitzung",
      description: "Beendet die Anmeldung in diesem Browser.",
    },
    caddy: {
      heading: "Caddy-Verbindung",
      connection: "Verbindung",
      connected: "Verbunden",
      notConfigured: "Nicht konfiguriert",
      lastSync: "Letzte erfolgreiche Synchronisierung",
      lastRevision: "Zuletzt angewendete Revision",
      running: "Laufende Konfiguration",
      matches: (n) => `Entspricht Revision #${n}`,
      differs: (n) =>
        `Entspricht nicht der zuletzt von Caddy Visualizer angewendeten Revision #${n}. Das ist kein Fehler von Caddy: Meist wurde die Caddyfile außerhalb geändert und neu geladen. Die nächste Änderung hier wendet den aktuellen Stand wieder an.`,
    },
    ingestion: {
      heading: "Access Log",
      status: "Status",
      states: {
        idle: "Startet …",
        ok: "Liest ein",
        missing: "Datei nicht gefunden",
        unreadable: "Keine Leseberechtigung",
        error: "Fehler beim Einlesen",
        passive: "Andere Instanz liest ein",
        "lock-unavailable": "Verwaltetes Verzeichnis nicht beschreibbar",
      },
      lastRun: "Letzter Lauf",
      skipped: "Übersprungene Zeilen",
      gaps: "Lücken",
      missingHelp:
        "Caddy schreibt noch kein Access Log an diese Stelle. Einrichtung: README, Abschnitt „Prepare Caddy“.",
      unreadableHelp:
        "Die Datei ist für den Manager (UID 1000) nicht lesbar, meist weil Caddy sie angelegt hat, bevor „mode 644“ in der Caddyfile stand. Einmal ausführen:",
      lockUnavailableHelp:
        "Der Manager (UID 1000) kann seine Lock-Datei im verwalteten Verzeichnis nicht anlegen, meist weil das Verzeichnis fehlt (README, Abschnitt „Prepare Caddy“) oder root gehört. Bis dahin liest er weder das Access Log ein noch wendet er Änderungen an. Einmal ausführen; die Änderung greift nach wenigen Sekunden:",
      clientIp: "Quell-IPs",
      clientIpDisabled: "werden nicht gespeichert",
      clientIpDisabledHelp:
        "Die Speicherung der Quell-IPs ist deaktiviert (STORE_CLIENT_IP=false). Neue Einträge werden ohne IP gespeichert. Bereits gespeicherte IPs werden nicht gelöscht, sie laufen mit den Log-Einträgen nach 14 Tagen aus.",
    },
  },
  config: {
    title: "Caddy Config",
    /** Texts of the "Klassisch" design (the Config page as on main). */
    classic: {
      heading: "Sites",
      intro:
        "Caddy liest seine Sites aus zwei gleichwertigen Quellen: deiner Caddyfile und den Formular-Sites. Beide bearbeitest du hier.",
      caddyfileCard: {
        title: "Caddyfile",
        text: "Sites, die du selbst schreibst, mit allem, was Caddy kann.",
        action: "Caddyfile bearbeiten",
      },
      formCard: {
        title: "Formular-Sites",
        text: "Reverse Proxies und Redirects per Formular, geschrieben in sites.caddy.",
        none: "Noch keine Formular-Sites",
        count: (n, enabled) =>
          `${plural(n, "Site", "Sites")}, davon ${enabled} aktiv`,
        action: "Site hinzufügen",
      },
      siteCount: (n) => plural(n, "Site", "Sites"),
    },
    heading: "Routen",
    intro:
      "Jede Zeile ist ein Hostname, den Caddy an ein Ziel weiterreicht. Formular-Sites bearbeitest du hier, alles andere in der Caddyfile.",
    openCaddyfile: "Caddyfile öffnen",
    routes: {
      label: "Routen",
      sourceCaddyfile: "Caddyfile",
      sourceForm: "Formular",
      line: (n) => `Zeile ${n}`,
      lineLabel: (n, host) => `${host}: Caddyfile, Zeile ${n}`,
      count: (n, enabled) =>
        `${plural(n, "Formular-Site", "Formular-Sites")}, davon ${enabled} aktiv`,
    },
    inline: {
      heading: "Neue Route",
      hostname: "Hostname",
      hostnamePlaceholder: "blog.example.lan",
      target: "Ziel",
      targetPlaceholder: "http://192.0.2.30:2368",
      tls: "TLS",
      submit: "Route anlegen",
      submitting: "Wird angelegt …",
      more: "Weitere Optionen",
      error: "Die Route konnte nicht angelegt werden.",
    },
    pending: {
      heading: "Vorgemerkt",
      intro:
        "Caddy prüft alles, bevor es live geht. Schlägt die Prüfung fehl, bleibt die laufende Revision aktiv.",
      empty: "Nichts vorgemerkt. Caddy läuft mit dem gespeicherten Stand.",
      emptyUnconfigured: "Keine Caddy-Anbindung – es gibt nichts anzuwenden.",
      draft: "Neue Route",
      draftNote: "noch nicht angelegt",
      kinds: {
        added: "Neue Route",
        removed: "Entfernt",
        enabled: "Aktiviert",
        disabled: "Deaktiviert",
        changed: "Geändert",
      },
      base: (n) => `Basis: Revision #${n}`,
      baseNone: "Basis: noch nichts angewendet",
    },
    notices: {
      created: (host) => `${host} wurde angelegt.`,
      updated: (host) => `Änderungen an ${host} wurden gespeichert.`,
    },
    apply: {
      applied: "Caddy hat die Konfiguration übernommen.",
      failed:
        "Caddy hat die Konfiguration nicht übernommen und läuft mit dem vorherigen Stand weiter.",
      pending: "Ob Caddy die Konfiguration übernommen hat, wird noch geprüft.",
      notConfigured:
        "Die Caddy-Anbindung ist nicht konfiguriert, die Änderung ist nur gespeichert.",
    },
    sync: {
      synced: "Caddy synchron",
      applying: "Wird angewendet …",
      checking: "Status wird geprüft",
      failed: "Anwendung fehlgeschlagen",
      "recovery-required": "Status unklar",
      "out-of-sync": "Nicht angewendet",
      idle: "Noch nichts angewendet",
      "other-instance": "Andere Instanz aktiv",
      "lock-unavailable": "Verwaltetes Verzeichnis nicht beschreibbar",
      "not-configured": "Caddy-Anbindung nicht konfiguriert",
    },
    syncDetail: {
      appliedLine: (n, at) =>
        `Caddy läuft mit Revision #${n}${at ? `, angewendet am ${at}` : ""}.`,
      noneApplied: "Bisher wurde keine Revision erfolgreich angewendet.",
      applying:
        "Die gespeicherte Konfiguration wird gerade an Caddy übertragen.",
      checking: (n) =>
        `Für Revision #${n} fehlt noch die Bestätigung von Caddy, z. B. nach einem Neustart von Caddy Visualizer.`,
      unclear: "Das Ergebnis der letzten Anwendung ist unklar.",
      notTaken: "Caddy hat die Konfiguration nicht übernommen.",
      outOfSync:
        "Die gespeicherte Konfiguration ist noch nicht in Caddy aktiv.",
      idle: "Sobald du die Caddyfile speicherst oder eine Formular-Site anlegst, wird die Konfiguration geprüft und auf Caddy angewendet.",
      otherInstance:
        "Eine andere Instanz von Caddy Visualizer verwaltet diese Caddy-Konfiguration. Diese Instanz speichert Änderungen, wendet aber nichts an. Es darf nur eine Instanz laufen.",
      lockUnavailable:
        "Caddy Visualizer kann seine Lock-Datei im verwalteten Verzeichnis (CADDY_MANAGED_DIR) nicht anlegen. Änderungen werden gespeichert, aber nicht angewendet. Mach das Verzeichnis für UID 1000 beschreibbar; den Befehl zeigt die Access-Log-Karte in den Einstellungen.",
      notConfigured:
        "Änderungen werden nur gespeichert, bis die Verbindung zu Caddy eingerichtet ist.",
      applyAgain: "Erneut anwenden",
      applyNow: "Jetzt anwenden",
      checkStatus: "Status prüfen",
    },
    revisionStatus: {
      pending: "Vorbereitet",
      loading: "Wird geladen",
      applied: "Angewendet",
      failed: "Fehlgeschlagen",
      "recovery-required": "Unklar",
    },
    triggers: {
      "site-created": "Site angelegt",
      "site-updated": "Site geändert",
      "site-enabled": "Site aktiviert",
      "site-disabled": "Site deaktiviert",
      "site-deleted": "Site gelöscht",
      retry: "Erneut angewendet",
      rollback: "Wiederhergestellt",
      "caddyfile-updated": "Caddyfile bearbeitet",
    },
    history: {
      heading: "Verlauf",
      text: (n) => `Die letzten ${n} Anwendungen auf Caddy`,
      lastApplied: "Zuletzt angewendet",
      rollbackTo: (n) => ` (auf #${n})`,
    },
    rollback: {
      button: "Wiederherstellen",
      title: (n) => `Revision #${n} wiederherstellen?`,
      text: (date) =>
        `Diese frühere Konfiguration vom ${date} wird wieder die aktuelle: Die Formular-Sites werden auf ihren Stand gesetzt und auf Caddy angewendet. Spätere Änderungen werden dabei ersetzt; sie bleiben im Verlauf nachvollziehbar.`,
      summary: (n, enabled) =>
        `${plural(n, "Formular-Site", "Formular-Sites")}, davon ${enabled} aktiv`,
      enabled: "aktiv",
      disabled: "deaktiviert",
      more: (n) => `und ${n} weitere`,
      none: "Keine Formular-Sites: alle Formular-Sites werden entfernt.",
      restoresMain: "Die Caddyfile wird ebenfalls auf diesen Stand gesetzt.",
      failed: "Die Revision konnte nicht wiederhergestellt werden.",
      notFound: "Diese Revision existiert nicht.",
    },
    preview: {
      heading: "Generierte Konfiguration",
      text: "sites.caddy, erzeugt aus den gespeicherten aktiven Formular-Sites. Nur zur Ansicht; an Caddy übertragen wird sie beim Anwenden. Passwort-Hashes sind ausgeblendet.",
      ariaContent: "Inhalt von sites.caddy",
      activeSites: (n) => plural(n, "aktive Site", "aktive Sites"),
      currentStatus: "Aktueller Status",
      lastApplied: "Letzte erfolgreiche Anwendung",
      revision: (n, at) => `Revision #${n}${at ? `, ${at}` : ""}`,
      matches: " (entspricht dieser Vorschau)",
      differs: "andere Konfiguration",
    },
    list: {
      hostname: "Hostname",
      upstream: "Upstream",
      target: "Ziel",
      tls: "TLS",
      basicAuth: "Basic Auth",
      skipTlsVerify: "Zertifikat ungeprüft",
      headers: (n) => plural(n, "Header", "Header"),
      loadBalanced: (n) => `Lastverteilung · ${n} Upstreams`,
      redirect: (code) => `Redirect ${code}`,
      redirectTo: "Weiterleitung nach",
      changed: "Geändert",
      status: "Status",
      active: "Aktiv",
      inactive: "Deaktiviert",
      activeLabel: (host) => `${host} aktiv`,
      edit: "Bearbeiten",
      editLabel: (host) => `${host} bearbeiten`,
      deleteLabel: (host) => `${host} löschen`,
      enabledNotice: (host, enabled) =>
        `${host} wurde ${enabled ? "aktiviert" : "deaktiviert"}.`,
      deletedNotice: (host) => `${host} wurde gelöscht.`,
      deleteTitle: "Site löschen?",
      deleteText:
        "wird aus den Formular-Sites entfernt. Das lässt sich nicht rückgängig machen. Um die Site nur vorübergehend abzuschalten, deaktiviere sie stattdessen.",
    },
    tls: {
      automatic: {
        short: "HTTPS automatisch",
        title: "Automatisch (HTTPS)",
        description:
          "Caddy holt ein Zertifikat und leitet HTTP auf HTTPS um. Der Hostname muss dafür öffentlich auflösbar sein.",
      },
      off: {
        short: "Nur HTTP",
        title: "HTTP",
        description:
          "Kein Zertifikat, die Site ist nur über http:// erreichbar. Für interne Dienste.",
      },
    },
    editor: {
      newTitle: "Site hinzufügen",
      newSubmit: "Site anlegen",
      editTitle: "Site bearbeiten",
      editSubmit: "Änderungen speichern",
      hostnameHint: "Die Adresse der Site, ohne http:// und ohne Pfad.",
      upstreamHint:
        "Ziel, an das Caddy die Anfragen weiterleitet: http:// oder https://, Host oder IP und optional ein Port.",
      skipTlsVerify: "Zertifikat des Upstreams nicht prüfen",
      skipTlsVerifyHint:
        "Für interne HTTPS-Ziele mit selbstsigniertem Zertifikat. Die Verbindung bleibt verschlüsselt, Caddy akzeptiert aber jedes Zertifikat (tls_insecure_skip_verify).",
      upstreamHeaders: "Upstream-Header",
      upstreamHeadersHint:
        "Zusätzliche HTTP-Header, die Caddy an den Zielserver weitergibt.",
      headerName: "Header",
      headerValue: "Wert",
      addHeader: "Header hinzufügen",
      removeHeader: (row) => `Header ${row} entfernen`,
      headerPlaceholdersHint:
        "Werte können unter anderem {remote_host}, {client_ip}, {scheme}, {host}, {hostport}, {port}, {method}, {uri}, {path}, {query}, {upstream_hostport} und {header.Name} enthalten. Ein hier gesetzter Header ersetzt den eingehenden.",
      headerSetByCaddy:
        "Diesen Header setzt Caddy bereits; dein Wert ersetzt den von Caddy.",
      headerSensitive:
        "Sieht nach Zugangsdaten aus: wird im Klartext in der Datenbank, in sites.caddy und in der Revisionshistorie gespeichert.",
      enabled: "Aktiviert",
      enabledHint:
        "Deaktivierte Sites bleiben gespeichert, erscheinen aber nicht in der generierten Konfiguration.",
      kind: "Art",
      kinds: {
        proxy: {
          title: "Reverse Proxy",
          description: "Caddy leitet Anfragen an einen Upstream weiter.",
        },
        redirect: {
          title: "Redirect",
          description:
            "Caddy antwortet mit einer Weiterleitung auf eine andere URL.",
        },
      },
      redirectTarget: "Ziel",
      redirectTargetHint:
        "Absolute URL mit http:// oder https://. Platzhalter wie {uri} (Pfad und Query) oder {path} übernehmen Teile der Anfrage.",
      redirectCode: "Art der Weiterleitung",
      redirectCodes: {
        301: {
          title: "301 Dauerhaft",
          description: "Browser merken sie sich; kann zu GET werden.",
        },
        302: {
          title: "302 Temporär",
          description: "Wird nicht gemerkt; kann zu GET werden.",
        },
        307: {
          title: "307 Temporär",
          description: "Behält Methode und Inhalt.",
        },
        308: {
          title: "308 Dauerhaft",
          description: "Behält Methode und Inhalt.",
        },
      },
      basicAuth: "Basic Auth aktivieren",
      basicAuthHint:
        "Caddy fragt nach Benutzername und Passwort, bevor eine Anfrage weitergeleitet wird. Setzt HTTPS voraus.",
      basicAuthActive:
        "Basic Auth ist aktiv. Das Passwort ist nur als Hash gespeichert.",
      username: "Benutzername",
      usernameHint: "Buchstaben, Ziffern, Punkt, Bindestrich und Unterstrich.",
      password: "Passwort",
      newPassword: "Neues Passwort",
      passwordHint: (min) => `Mindestens ${min} Zeichen.`,
      keepPasswordHint: (min) =>
        `Leer lassen, um das bisherige Passwort zu behalten. Ein neues braucht mindestens ${min} Zeichen.`,
      showPassword: "Passwort anzeigen",
      hidePassword: "Passwort verbergen",
      generatePassword: "Generieren",
      generatedNotice:
        "Passwort generiert. Jetzt notieren: Nach dem Speichern lässt es sich nicht mehr anzeigen.",
      lb: {
        title: "Lastverteilung",
        hint: "Anfragen auf mehrere Upstreams verteilen. Caddy verteilt selbst (reverse_proxy).",
        upstreams: "Upstreams",
        upstreamsHint:
          "In Reihenfolge: Der erste erscheint in Listen, und die Strategie „Erster verfügbarer“ bevorzugt die oberen. Deaktivierte Upstreams bleiben gespeichert, bekommen aber keinen Traffic.",
        upstream: (n: number) => `Upstream ${n}`,
        address: "Adresse",
        label: "Bezeichnung (optional)",
        weight: "Gewichtung",
        weightHint: "Relativer Anteil neuer Anfragen; 0 = keine.",
        enabled: "Aktiviert",
        add: "Upstream hinzufügen",
        remove: (n: number) => `Upstream ${n} entfernen`,
        moveUp: (n: number) => `Upstream ${n} nach oben`,
        moveDown: (n: number) => `Upstream ${n} nach unten`,
        policy: "Strategie",
        policies: {
          random: {
            title: "Zufällig",
            description: "Wählt einen Upstream zufällig (Caddys Standard).",
          },
          round_robin: {
            title: "Reihum",
            description: "Nimmt die Upstreams der Reihe nach.",
          },
          weighted_round_robin: {
            title: "Reihum gewichtet",
            description:
              "Der Reihe nach im Verhältnis der Gewichtungen. Gewichtungen sind Konfiguration, kein gemessener Traffic.",
          },
          least_conn: {
            title: "Wenigste Verbindungen",
            description:
              "Wählt den Upstream mit den wenigsten offenen Anfragen.",
          },
          first: {
            title: "Erster verfügbarer",
            description:
              "Immer der erste verfügbare Upstream der Liste: Failover. Mit Health Checks verwenden.",
          },
          ip_hash: {
            title: "IP-Hash",
            description:
              "Dieselbe Client-IP landet beim selben Upstream (IP der direkten Gegenstelle).",
          },
          uri_hash: {
            title: "URI-Hash",
            description: "Derselbe Pfad mit Query landet beim selben Upstream.",
          },
          header: {
            title: "Header-Hash",
            description:
              "Derselbe Wert eines Request-Headers landet beim selben Upstream; ohne Header: zufällig.",
          },
          cookie: {
            title: "Cookie (Sticky Sessions)",
            description:
              "Caddy setzt ein Cookie, das einen Client bei seinem Upstream hält; ohne Cookie: zufällig.",
          },
        },
        header: "Header",
        headerHint: "Name des Request-Headers für den Hash, z. B. X-Tenant.",
        cookie: "Cookie-Name",
        cookieHint:
          "Caddy setzt dieses Cookie (HMAC der Upstream-Adresse, ohne Secret).",
        advanced: "Health Checks und Wiederholungen",
        advancedHint: "Optional. Standardmäßig aus.",
        active: "Aktive Health Checks",
        activeHint:
          "Caddy ruft in einem Intervall einen Pfad auf jedem Upstream ab und nimmt fehlerhafte aus der Verteilung.",
        healthUri: "Pfad",
        healthInterval: "Intervall",
        healthTimeout: "Timeout",
        healthStatus: "Erwarteter Status",
        healthFails: "Fehler bis ungesund",
        healthPasses: "Erfolge bis gesund",
        failsPassesHint: "Werte ungleich 1 brauchen Caddy 2.8 oder neuer.",
        passive: "Passive Health Checks",
        passiveHint:
          "Caddy zählt fehlgeschlagene Anfragen und nimmt einen Upstream für eine Weile aus der Verteilung.",
        failDuration: "Fehler merken für",
        maxFails: "Fehler bis ungesund",
        unhealthyStatus: "Statuscodes, die als Fehler zählen",
        unhealthyStatusHint: "Optional, z. B. 5xx oder 502 503.",
        unhealthyLatency: "Antwortzeit, die als Fehler zählt",
        optionalHint: "Optional.",
        retries: "Wiederholungen",
        retriesHint:
          "Ist ein Upstream nicht erreichbar, versucht Caddy einen anderen. Eine Anfrage, die nie bei einem Upstream ankam, darf immer wiederholt werden.",
        retryCount: "Wiederholungen",
        tryDuration: "Versuchen für",
        tryInterval: "Pause zwischen Versuchen",
        retryMethods: "Methoden, die wiederholt werden dürfen",
        retryWarning:
          "Nur idempotente Methoden sind wählbar: Ein wiederholtes POST oder PATCH, das schon bei einem Upstream ankam, könnte doppelt ausgeführt werden (z. B. eine doppelte Bestellung).",
      },
      rateLimit: "Rate Limiting",
      rateLimitHint:
        "Caddy beantwortet Anfragen über dem Limit mit 429 Too Many Requests und einem Retry-After-Header. Jede Regel zählt für sich, pro Client und pro Caddy-Instanz; die Zähler liegen im Arbeitsspeicher.",
      rateLimitModule: {
        available: "Modul installiert",
        missing: "Modul fehlt",
        unknown: "Modulstatus unbekannt",
      },
      rateLimitMissing:
        "Das laufende Caddy enthält das Rate-Limit-Modul (github.com/mholt/caddy-ratelimit) nicht. Baue ein Caddy-Image damit, siehe docs/rate-limiting.md. Vorhandene Regeln lassen sich weiterhin deaktivieren oder entfernen.",
      rateLimitUnknown:
        "Caddy konnte nicht gefragt werden, ob das Rate-Limit-Modul installiert ist. Neue Regeln lassen sich hinzufügen, sobald Caddy erreichbar ist.",
      ruleName: "Name",
      ruleEnabled: "Aktiv",
      rulePath: "Pfad",
      rulePathHint:
        "Leer: jede Anfrage. * als Platzhalter, z. B. /api/* oder /login.",
      ruleEvents: "Anfragen",
      ruleWindow: "Pro",
      ruleWindowHint: "z. B. 30s, 1m oder 1h",
      ruleKey: "Zählen pro",
      ruleKeyName: { header: "Header-Name", cookie: "Cookie-Name" },
      ruleKeys: {
        remote_ip: {
          title: "Remote-IP",
          hint: "Adresse der direkten Verbindung; nicht fälschbar. Hinter einem weiteren Proxy oder einem gemeinsamen NAT teilen sich alle dessen Clients ein Limit. IPv6 zählt pro /64.",
        },
        client_ip: {
          title: "Client-IP",
          hint: "Client-Adresse aus X-Forwarded-For, aber nur von Proxys, die in trusted_proxies deiner Caddyfile stehen; sonst die Adresse der Verbindung. IPv6 zählt pro /64.",
        },
        header: {
          title: "Request-Header",
          hint: "Wert eines Request-Headers, z. B. ein API-Key. Vom Client gewählt: unterscheidet Clients, hält aber keinen auf, der ihn ändert. Anfragen ohne ihn teilen sich ein Limit.",
        },
        cookie: {
          title: "Cookie",
          hint: "Wert eines Cookies, z. B. einer Session. Vom Client gewählt: unterscheidet Clients, hält aber keinen auf, der ihn ändert. Anfragen ohne ihn teilen sich ein Limit.",
        },
        site: {
          title: "Alle Clients zusammen",
          hint: "Ein gemeinsames Limit für alle Clients dieser Site (oder dieses Pfads).",
        },
      },
      addRule: "Regel hinzufügen",
      removeRule: (row: number) => `Regel ${row} entfernen`,
    },
    accessLog: {
      heading: "Access Log für Caddyfile-Sites",
      text: "Sites aus deiner Caddyfile erscheinen nur in Metriken und Logs, wenn sie den Baustein access_log importieren. Caddy Visualizer ergänzt die Zeile für dich; Caddy prüft das Ergebnis vorher, und jede Änderung lässt sich zurückrollen.",
      enableAll: (n) => `Für alle aktivieren (${plural(n, "Site", "Sites")})`,
      enableSelected: (n) => `Für Auswahl aktivieren (${n})`,
      allActive: "Alle Sites deiner Caddyfile schreiben ins Access Log.",
      active: "Aktiv",
      oneLine: "Einzeilig: bitte im Editor ergänzen",
      snippetBelow:
        "Steht vor dem Baustein (access_log): Baustein im Editor nach oben verschieben",
      line: (n) => `Zeile ${n}`,
      select: (sites) => `${sites} auswählen`,
      snippetMissing:
        "Deine Caddyfile definiert den Baustein (access_log) noch nicht. Füge ihn zuerst hinzu (siehe README, „Prepare Caddy“).",
      saved: "import access_log wurde ergänzt.",
    },
    notFound: {
      title: "Site nicht gefunden",
      text: "Diese Site existiert nicht (mehr). Vielleicht wurde sie inzwischen gelöscht.",
    },
    error: {
      title: "Die Caddy-Konfiguration konnte nicht geladen werden",
      text: "Beim Laden der Sites ist ein Fehler aufgetreten. Bitte versuche es erneut.",
    },
    loading: "Sites werden geladen …",
  },
  caddyfile: {
    title: "Caddyfile",
    heading: "Caddyfile bearbeiten",
    intro:
      "Die Haupt-Caddyfile von Caddy, an ihrem Ort auf dem Server. „Prüfen“ lässt Caddy den Text validieren, ohne etwas zu ändern. „Speichern & anwenden“ lädt ihn und schreibt die Datei erst, wenn Caddy ihn übernommen hat.",
    rules:
      "Die admin-Einstellung im globalen Block und die Zeile import /config/manager/sites.caddy müssen erhalten bleiben.",
    replaced:
      "Die Caddyfile wurde auf dem Server durch eine neue Datei ersetzt (z. B. von einem Editor, der beim Speichern umbenennt). Caddy und Caddy Visualizer sehen noch die alte Fassung. Beide Container neu erstellen, bevor du hier speicherst.",
    notWritable:
      "Die Caddyfile ist für Caddy Visualizer (UID 1000) nicht beschreibbar. Prüfen geht, Speichern nicht. Siehe README, Abschnitt „Prepare Caddy“.",
    unreadable: (path) => `Die Caddyfile ${path} konnte nicht gelesen werden.`,
    content: "Inhalt der Caddyfile",
    check: "Prüfen",
    save: "Speichern & anwenden",
    dirty: "Ungespeicherte Änderungen",
    clean: "Entspricht der Datei",
    accepted: "Caddy akzeptiert die Konfiguration.",
    unchanged: " Keine Änderungen gegenüber der Datei.",
    saved: "Die Caddyfile wurde gespeichert. ",
    notSaved: "Die Caddyfile wurde nicht geändert. ",
    diffLabel: "Änderungen gegenüber der Datei",
    tooLarge: "Die Änderung ist zu groß für eine Gegenüberstellung.",
    skipped: (n) =>
      `⋯ ${plural(n, "unveränderte Zeile", "unveränderte Zeilen")}`,
    conflict:
      "Die Caddyfile wurde inzwischen an anderer Stelle geändert. Bitte lade die Seite neu; kopiere deine Eingabe vorher.",
    nothingToSave: "Keine Änderungen gegenüber der Datei.",
  },
  actions: {
    siteSaveFailed:
      "Die Site konnte nicht gespeichert werden. Bitte versuche es erneut.",
    changeFailed:
      "Die Änderung konnte nicht gespeichert werden. Bitte versuche es erneut.",
    deleteFailed:
      "Die Site konnte nicht gelöscht werden. Bitte versuche es erneut.",
    siteGone: "Diese Site existiert nicht mehr. Die Liste wurde aktualisiert.",
    siteConflict:
      "Die Site wurde inzwischen von einer anderen Änderung aktualisiert. Bitte lade die Seite neu.",
  },
  codes: {
    "validation.required": "Bitte gib einen Wert ein.",
    "validation.tls": "Bitte wähle einen gültigen TLS-Modus.",
    "validation.enabled": "Ungültiger Wert für „aktiviert“.",
    "validation.invalid": "Ungültige Eingabe.",
    "hostname.required": "Bitte gib einen Hostnamen ein.",
    "hostname.scheme":
      "Bitte gib nur den Hostnamen ohne http:// oder https:// ein.",
    "hostname.whitespace": "Der Hostname darf keine Leerzeichen enthalten.",
    "hostname.path": "Der Hostname darf keinen Pfad enthalten.",
    "hostname.wildcard":
      "Wildcard-Hostnamen (*.example.com) werden noch nicht unterstützt.",
    "hostname.port": "Der Hostname darf keinen Port enthalten.",
    "hostname.tooLong": "Der Hostname darf höchstens 253 Zeichen lang sein.",
    "hostname.invalid":
      "Bitte gib einen gültigen Hostnamen ein (Buchstaben a–z, Ziffern, Bindestriche und Punkte, z. B. app.example.com).",
    "hostname.incomplete":
      "Bitte gib einen vollständigen Hostnamen mit Domain ein, z. B. app.example.com.",
    "hostname.ip":
      "IP-Adressen werden als Site-Adresse nicht unterstützt. Bitte gib einen Hostnamen ein.",
    "upstream.required":
      "Bitte gib einen Upstream ein, z. B. http://192.168.1.20:8080.",
    "upstream.characters":
      "Der Upstream darf keine Leerzeichen, Zeilenumbrüche oder Sonderzeichen außerhalb von ASCII enthalten.",
    "upstream.scheme": "Der Upstream muss mit http:// oder https:// beginnen.",
    "upstream.credentials":
      "Der Upstream darf keine Zugangsdaten (benutzer@) enthalten.",
    "upstream.path":
      "Der Upstream darf keinen Pfad, keine Query und kein Fragment enthalten.",
    "upstream.host":
      "Bitte gib einen gültigen Upstream-Host an (Hostname, IPv4- oder IPv6-Adresse).",
    "upstream.port": "Der Port muss eine Zahl zwischen 1 und 65535 sein.",
    "upstream.skipVerifyNeedsHttps":
      "Die Zertifikatsprüfung lässt sich nur bei einem https://-Upstream abschalten.",
    "header.nameRequired": "Bitte gib einen Header-Namen an.",
    "header.nameTooLong": "Der Header-Name darf höchstens 100 Zeichen haben.",
    "header.nameInvalid":
      "Bitte gib einen gültigen Header-Namen an: Buchstaben, Ziffern und Bindestriche (z. B. X-Real-IP), beginnend mit Buchstabe oder Ziffer.",
    "header.nameReserved": (p: P) =>
      `${p.name} steuert die Verbindung selbst und lässt sich hier nicht setzen.`,
    "header.duplicate": (p: P) =>
      `${p.name} ist weiter oben schon gesetzt (Groß-/Kleinschreibung zählt nicht).`,
    "header.tooMany": (p: P) => `Höchstens ${p.max} Header pro Site.`,
    "rateLimit.nameRequired": "Bitte einen Namen eingeben.",
    "rateLimit.nameInvalid": (p: P) =>
      `Kleinbuchstaben, Ziffern und Bindestriche, höchstens ${p.max} Zeichen.`,
    "rateLimit.nameDuplicate": (p: P) =>
      `Eine andere Regel heißt bereits „${p.name}“.`,
    "rateLimit.pathInvalid":
      "Ein Pfad beginnt mit / und enthält keine Leerzeichen, Anführungszeichen, Klammern oder #.",
    "rateLimit.eventsInvalid": (p: P) => `Eine ganze Zahl von 1 bis ${p.max}.`,
    "rateLimit.windowInvalid":
      "Eine Dauer von 1s bis 24h, z. B. 30s, 1m oder 1h.",
    "rateLimit.keyNameRequired": "Bitte einen Namen eingeben.",
    "rateLimit.keyNameInvalid":
      "Nur Buchstaben, Ziffern, Bindestrich und Unterstrich, beginnend mit Buchstabe oder Ziffer.",
    "rateLimit.tooMany": (p: P) => `Höchstens ${p.max} Regeln pro Site.`,
    "rateLimit.moduleMissing":
      "Das laufende Caddy hat kein Rate-Limit-Modul (github.com/mholt/caddy-ratelimit). Installiere es oder deaktiviere die Rate-Limit-Regeln.",
    "header.valueRequired": "Bitte gib einen Wert an.",
    "header.valueTooLong": "Der Wert darf höchstens 1024 Zeichen haben.",
    "header.valueControl":
      "Der Wert darf keine Zeilenumbrüche oder Steuerzeichen enthalten.",
    "header.valueAscii":
      "Der Wert darf nur ASCII-Zeichen enthalten (keine Umlaute oder Emoji).",
    "header.valueBackslash":
      "Ein Backslash darf nicht vor einem Anführungszeichen oder am Ende stehen.",
    "header.valuePlaceholder":
      "Geschweifte Klammern sind nur für unterstützte Platzhalter wie {remote_host} oder {header.Name} erlaubt.",
    "lb.policy": "Bitte eine Lastverteilungs-Strategie wählen.",
    "lb.duplicate": "Dieser Upstream steht schon in der Liste.",
    "lb.mixedSchemes":
      "Alle Upstreams brauchen dasselbe Schema (alle http:// oder alle https://).",
    "lb.label": (p: P) =>
      `Die Bezeichnung darf höchstens ${p.max} Zeichen und keine Zeilenumbrüche haben.`,
    "lb.weight": (p: P) => `Bitte eine ganze Zahl von 0 bis ${p.max} eingeben.`,
    "lb.backendsCount": (p: P) =>
      `Lastverteilung braucht ${p.min} bis ${p.max} Upstreams. Für einen einzelnen Upstream die Lastverteilung ausschalten.`,
    "lb.noneEnabled": "Mindestens ein Upstream muss aktiviert sein.",
    "lb.weightsZero":
      "Mindestens ein aktivierter Upstream braucht eine Gewichtung über 0.",
    "lb.cookie":
      "Bitte einen Cookie-Namen eingeben: Buchstaben, Ziffern, Bindestrich und Unterstrich, beginnend mit Buchstabe oder Ziffer.",
    "lb.duration": (p: P) =>
      `Bitte eine Dauer von ${p.min} bis ${p.max} eingeben, z. B. 250ms, 10s, 5m oder 1h.`,
    "lb.healthUri":
      "Bitte einen Pfad mit / am Anfang eingeben, z. B. /health (eine Query ist erlaubt; keine Leerzeichen, geschweiften Klammern oder #).",
    "lb.status":
      "Bitte einen Statuscode wie 200 oder eine Klasse wie 2xx eingeben.",
    "lb.statusList": (p: P) =>
      `Bitte bis zu ${p.max} Statuscodes oder Klassen eingeben, z. B. 5xx 429.`,
    "lb.count": (p: P) =>
      `Bitte eine ganze Zahl von ${p.min} bis ${p.max} eingeben.`,
    "lb.retryMethods":
      "Bitte mindestens eine Methode wählen, die wiederholt werden darf.",
    "lb.retryLimit":
      "Bitte eine Anzahl Wiederholungen oder eine Dauer (oder beides) eingeben.",
    "site.duplicate": "Für diesen Hostnamen existiert bereits eine Site.",
    "accessLog.snippetMissing":
      "Die Caddyfile definiert den Baustein (access_log) nicht; es wurde nichts geändert.",
    "accessLog.nothingToAdd":
      "Die ausgewählten Sites importieren access_log bereits.",
    "validation.kind": "Bitte wähle Reverse Proxy oder Redirect.",
    "redirect.targetRequired": "Bitte gib eine Ziel-URL ein.",
    "redirect.targetTooLong": ({ max }: P) =>
      `Das Ziel darf höchstens ${max} Zeichen haben.`,
    "redirect.targetScheme":
      "Das Ziel muss mit http:// oder https:// beginnen, z. B. https://www.example.com{uri}.",
    "redirect.targetChars":
      "Das Ziel darf nur URL-Zeichen und die Platzhalter {uri}, {path}, {query}, {host}, {hostport} und {scheme} enthalten (keine Leerzeichen, Anführungszeichen oder #).",
    "redirect.targetInvalid": "Das ist keine gültige URL mit Host.",
    "redirect.code": "Bitte wähle 301, 302, 307 oder 308.",
    "redirect.noBasicAuth":
      "Basic Auth gibt es für Redirects nicht: Caddy würde weiterleiten, bevor es nach Zugangsdaten fragt.",
    "basicAuth.usernameRequired": "Bitte gib einen Benutzernamen ein.",
    "basicAuth.usernameTooLong": ({ max }: P) =>
      `Der Benutzername darf höchstens ${max} Zeichen haben.`,
    "basicAuth.usernameChars":
      "Der Benutzername darf nur Buchstaben, Ziffern, Punkt, Bindestrich und Unterstrich enthalten und muss mit einem Buchstaben oder einer Ziffer beginnen.",
    "basicAuth.passwordRequired": "Bitte gib ein Passwort ein.",
    "basicAuth.passwordTooShort": ({ min }: P) =>
      `Das Passwort braucht mindestens ${min} Zeichen.`,
    "basicAuth.passwordTooLong": ({ max }: P) =>
      `Das Passwort darf höchstens ${max} Bytes lang sein (mit Umlauten oder Emoji weniger Zeichen).`,
    "basicAuth.passwordChars":
      "Das Passwort darf keine Steuerzeichen enthalten.",
    "basicAuth.requiresHttps":
      "Basic Auth braucht HTTPS: Ohne werden Benutzername und Passwort unverschlüsselt übertragen. Wähle „Automatisch (HTTPS)“.",
    "rollback.invalidSnapshot":
      "Der gespeicherte Stand dieser Revision ist ungültig und kann nicht wiederhergestellt werden.",
    "overview.previewFailed":
      "Die Vorschau konnte nicht erzeugt werden, weil gespeicherte Site-Daten ungültig sind.",
    "main.invalidPath": "Ungültiger Pfad für den Import.",
    "main.importMissing": (p: P) =>
      `Die Caddyfile muss die Zeile „import ${p.path}“ genau einmal enthalten.`,
    "main.sitesImportMissing": (p: P) =>
      `Die Caddyfile muss die Zeile „import ${p.path}“ genau einmal enthalten; dort stehen die Formular-Sites.`,
    "main.adminChanged":
      "Die admin-Einstellung im globalen Block kann hier nicht geändert werden, sonst verliert Caddy Visualizer die Verbindung zu Caddy. Ändere sie bei Bedarf per SSH.",
    "main.missing": "Der Inhalt fehlt.",
    "main.tooLarge": (p: P) => `Die Caddyfile ist größer als ${p.kib} KiB.`,
    "main.nul": "Der Inhalt enthält ein Nullbyte.",
    "apply.mainUnreadable": "Die Haupt-Caddyfile konnte nicht gelesen werden.",
    "apply.staging": "Die Konfigurationsdatei konnte nicht vorbereitet werden.",
    "apply.rejected":
      "Die Konfiguration konnte von Caddy nicht übernommen werden.",
    "apply.unreachable":
      "Caddy ist nicht erreichbar oder antwortet nicht. An der laufenden Konfiguration wurde nichts geändert.",
    "apply.notTaken":
      "Caddy hat die Konfiguration nicht übernommen und läuft mit dem vorherigen Stand weiter.",
    "apply.unknownOutcome":
      "Ob Caddy die Konfiguration übernommen hat, ist noch unklar. Der Status wird erneut geprüft.",
    "apply.ambiguous":
      "Die laufende Caddy-Konfiguration entspricht weder dieser noch der vorherigen Revision, z. B. nach einer manuellen Änderung. Bitte erneut anwenden.",
    "apply.promoteFailed":
      "Caddy hat die Konfiguration übernommen, aber die Dateien konnten nicht aktualisiert werden. Ein Neustart von Caddy würde den vorherigen Stand laden.",
    "apply.aborted":
      "Abgebrochen, bevor Caddy kontaktiert wurde (Caddy Visualizer wurde neu gestartet).",
    "apply.superseded":
      "Ergebnis nicht mehr feststellbar, inzwischen gibt es eine neuere Revision.",
    "apply.invalidSites":
      "Die gespeicherten Sites sind ungültig. Es wurde nichts an Caddy übertragen.",
    "apply.internal":
      "Beim Anwenden ist ein interner Fehler aufgetreten. An Caddy wurde nichts übertragen.",
    "apply.manualConflict": (p: P) =>
      `Der Hostname ${p.hostname} wird bereits in der Caddyfile verwendet${p.pattern === p.hostname ? "" : ` (${p.pattern})`}. Formular-Sites dürfen dortige Sites nicht überschreiben.`,
    "apply.otherInstance":
      "Eine andere Instanz von Caddy Visualizer verwaltet diese Konfiguration. Hier wurde nichts an Caddy übertragen.",
    "apply.lockUnavailable":
      "Das verwaltete Verzeichnis ist für Caddy Visualizer nicht beschreibbar (Lock-Datei). Nichts wurde an Caddy übertragen.",
    "apply.rollbackSource":
      "Nur Revisionen, die schon einmal erfolgreich angewendet wurden, können wiederhergestellt werden.",
    "apply.mainConflict":
      "Die Caddyfile wurde inzwischen an anderer Stelle geändert. Bitte lade die Seite neu; kopiere deine Eingabe vorher.",
    "apply.mainChanged":
      "Caddy hat die Konfiguration übernommen, aber die Caddyfile wurde währenddessen an anderer Stelle geändert und deshalb nicht überschrieben.",
    "apply.duplicateAddress": (p: P) =>
      `Die Site-Adresse ${p.address} ist in der Caddy-Konfiguration bereits definiert, z. B. in der Caddyfile.`,
    "apply.notConfigured": "Die Caddy-Anbindung ist nicht konfiguriert.",
    "caddy.timeout": "Caddy hat nicht rechtzeitig geantwortet.",
    "caddy.unreachable": "Die Admin API von Caddy ist nicht erreichbar.",
    "caddy.rejected": (p: P) =>
      `Caddy hat die Anfrage abgelehnt (HTTP ${p.status}).`,
    "caddy.invalidResponse": "Caddy hat eine unerwartete Antwort geliefert.",
    "ingestion.gap":
      "Eine rotierte Logdatei war schon gelöscht; dazwischen fehlen Einträge.",
    "cert.dnsTimeout": "Die DNS-Abfrage hat nicht rechtzeitig geantwortet.",
    "cert.dnsNotFound":
      "Der Hostname lässt sich nicht auflösen (kein DNS-Eintrag).",
    "cert.dnsFailed": "Die DNS-Abfrage ist fehlgeschlagen.",
    "cert.addressForbidden": (p: P) =>
      `Löst auf ${p.address} auf (Loopback, Link-Local oder reserviert). Solche Adressen werden nie geprüft.`,
    "cert.addressPrivate": (p: P) =>
      `Löst auf die private Adresse ${p.address} auf. Für interne Sites ihre Domain in CERT_CHECK_PRIVATE_DOMAINS eintragen.`,
    "cert.timeout": "Keine rechtzeitige TLS-Antwort auf Port 443.",
    "cert.refused": "Verbindung zu Port 443 abgelehnt.",
    "cert.networkUnreachable":
      "Die Adresse ist von diesem Server aus nicht erreichbar.",
    "cert.connectFailed": (p: P) => `Verbindung fehlgeschlagen (${p.detail}).`,
    "cert.handshakeFailed": (p: P) =>
      `TLS-Handshake fehlgeschlagen (${p.detail}). Oft hat der Server für diesen Namen noch kein Zertifikat.`,
    "cert.noCertificate": "Der Server hat kein Zertifikat gesendet.",
    "cert.expired": "Das Zertifikat ist abgelaufen.",
    "cert.notYetValid": "Das Zertifikat ist noch nicht gültig.",
    "cert.hostname": (p: P) =>
      `Das Zertifikat deckt den Hostnamen ${p.hostname} nicht ab.`,
    "cert.untrusted": (p: P) =>
      `Der Zertifikatskette wird nicht vertraut (${p.detail}), z. B. selbst signiert oder von einer internen CA.`,
    "cert.rejected": (p: P) => `Das Zertifikat wurde abgelehnt (${p.detail}).`,
    "cert.checkFailed": "Die Prüfung ist unerwartet fehlgeschlagen.",
    "cert.runDone": (p: P) =>
      `${plural(Number(p.n), "Hostname", "Hostnamen")} geprüft.`,
    "cert.runRecent": "Gerade erst geprüft; das Ergebnis wird angezeigt.",
  },
};
