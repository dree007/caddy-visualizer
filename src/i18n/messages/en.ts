/* English texts; the reference shape for every other language. */

type P = Record<string, string | number>;
const plural = (n: number, one: string, many: string) =>
  `${n} ${n === 1 ? one : many}`;

const daysLeft = (n: number) =>
  n < 0
    ? `expired ${plural(-n, "day", "days")} ago`
    : n === 0
      ? "expires today"
      : `${plural(n, "day", "days")} left`;

export const en = {
  app: {
    name: "Caddy Visualizer",
    /** Home-screen label; the full name does not fit under an app icon. */
    shortName: "Caddy",
    description: "Manage and observe a Caddy server",
    brandHome: "Caddy Visualizer – Dashboard",
  },
  nav: {
    main: "Main navigation",
    skip: "Skip to content",
    dashboard: {
      label: "Dashboard",
      short: "Overview",
      intro: "The last 24 hours and your sites at a glance.",
    },
    metrics: {
      label: "Metrics",
      short: "Metrics",
      intro:
        "Requests, status codes and response times from Caddy's access log.",
    },
    logs: {
      label: "Logs",
      short: "Logs",
      intro: "Individual requests, newest first.",
    },
    config: {
      label: "Caddy Config",
      short: "Config",
      intro: "Your Caddyfile and form sites, applied together.",
    },
    certificates: {
      label: "Certificates",
      short: "Certs",
      intro: "TLS certificates your sites deliver over HTTPS.",
    },
    settings: {
      label: "Settings",
      short: "Settings",
      intro: "Connection to Caddy, log ingestion and personal preferences.",
    },
  },
  account: {
    menu: (user: string) => `Account of ${user}`,
    signedInAs: "Signed in as",
    appearance: "Appearance",
    system: "System",
    light: "Light",
    dark: "Dark",
    language: "Language",
    design: "Design",
    logout: "Log out",
    settings: "Appearance and language",
    install: "Install as app",
    installIos: "In Safari: Share, then “Add to Home Screen”.",
    installManual:
      "In the browser menu, choose “Install app”; in Safari, File → “Add to Dock”.",
  },
  languages: { en: "English", de: "Deutsch" },
  common: {
    pageNotFound: {
      title: "Page not found",
      text: "This page does not exist. Check the address or go back to the overview.",
    },
    backToOverview: "Back to overview",
    cancel: "Cancel",
    delete: "Delete",
    deleting: "Deleting …",
    saving: "Saving …",
    edit: "Edit",
    retry: "Try again",
    applying: "Applying …",
    dismiss: "Dismiss notice",
    none: "None yet",
    notConfigured: "The Caddy connection is not configured (CADDY_ADMIN_URL).",
  },
  login: {
    title: "Log in",
    subtitle: "Log in with your admin account.",
    username: "Username",
    password: "Password",
    submit: "Log in",
    submitting: "Logging in …",
    invalid: "Username or password is incorrect.",
    throttled: "Too many failed attempts. Please try again in a few minutes.",
    missing: "Please enter username and password.",
    insecureHttp:
      "This page is open over plain HTTP. Browsers keep the secure login cookie only on localhost, so logging in fails here. Open it over HTTPS, or set ALLOW_INSECURE_LAN_HTTP=true in the .env next to compose.yaml (trusted networks only) and restart.",
  },
  dashboard: {
    title: "Dashboard",
    loading: "Loading dashboard …",
    errorTitle: "The dashboard could not be loaded",
    errorText:
      "Loading the traffic data failed. Please try again. Details are in the server log.",
    sitesHeading: "Sites in Caddy",
    sitesLive: "Live from the running configuration",
    sitesCount: (n: number) =>
      `${plural(n, "site", "sites")}, live from the running configuration`,
    noSitesTitle: "Caddy serves no sites.",
    noSitesText: "Add a site under Config or write it into the Caddyfile.",
    last24h: "Last 24 hours",
    allMetrics: "All metrics",
    noTrafficTitle: "No traffic data yet",
    noTrafficText:
      "As soon as Caddy's access log is read, requests, traffic and status codes appear here.",
    requestsPerHour: "Requests per hour",
    certificatesHeading: "Certificates",
    allCertificates: "All certificates",
    chartLegend: "Red dots: periods with server errors, sized by count",
    headline: "Where Caddy forwards",
    lead: {
      "24h": "Line thickness shows the requests of the last 24 hours.",
      "7d": "Line thickness shows the requests of the last 7 days.",
      "30d": "Line thickness shows the requests of the last 30 days.",
    },
    revision: (n: number) => `Caddy runs revision #${n}.`,
    schematic: {
      hosts: "Hostnames",
      proxy: "Reverse proxy",
      upstreams: "Upstreams",
      requests: (n: string) => `${n} requests`,
      errors: (n: string) => `${n} × 5xx`,
      moreHosts: (n: number) => `${n} more ${n === 1 ? "host" : "hosts"}`,
      moreUpstreams: (n: number) =>
        `${n} more ${n === 1 ? "upstream" : "upstreams"}`,
      alt: (hosts: number, upstreams: number, requests: string) =>
        `${plural(hosts, "host", "hosts")} forwarded through Caddy to ${plural(upstreams, "upstream", "upstreams")}, ${requests} requests in total.`,
      altRow: (name: string, requests: string, errors: string) =>
        `${name}: ${requests} requests${errors ? `, ${errors}` : ""}`,
      estimated:
        "Where the access log names no upstream, a host's requests are split evenly across its configured upstreams.",
      noUpstreams:
        "No upstream is known for these hosts yet. Proxy sites show their targets here.",
      clipped:
        "Per-upstream data is kept for 14 days: line widths and 5xx marks at the upstreams cover at most the last 14 days, host figures the selected period.",
    },
    events: {
      heading: "Latest events",
      empty: "No events yet.",
      serverErrors: "Server errors (5xx)",
      serverErrorsDetail: (period: string, n: string) =>
        `${period}, ${n} requests`,
      revisionApplied: (n: number) => `Revision #${n} applied`,
      revisionFailed: (n: number) => `Revision #${n} failed`,
      revisionOpen: (n: number) => `Revision #${n} not settled`,
      logRead: "Access log read",
      logReadDetail: (when: string, n: string) => `${when}, ${n} new entries`,
    },
    statusPerHost: {
      heading: "Status codes per host",
      host: "Host",
      distribution: "Distribution",
      errors4xx: "4xx",
      errors5xx: "5xx",
      more: (n: number) => `${n} more hosts in the metrics`,
    },
  },
  certificates: {
    title: "Certificates",
    summary: {
      valid: "Valid",
      expiring: "Expiring soon",
      problems: "Expired or faulty",
    },
    statuses: {
      valid: "Valid",
      expiring: "Expiring soon",
      expired: "Expired",
      invalid: "Invalid",
      unreachable: "Unreachable",
      "not-checked": "Not checked",
      "not-applicable": "Not applicable",
    },
    reasons: {
      wildcard:
        "Wildcard entry: not a host name that can be connected to. Concrete host names of this domain are checked on their own.",
      ip: "IP address: certificates are checked for host names only.",
      "not-a-hostname": "Not a complete DNS host name (e.g. localhost).",
      http: "Served over plain HTTP only.",
      blocked: "Not checked because of its address.",
    },
    checkNow: "Check now",
    checking: "Checking …",
    lastRun: (time: string) => `Last check ${time}`,
    neverRun: "Not checked yet",
    runningNote: "A check is running; results appear when it is done.",
    observedNote:
      "Shows the certificate each endpoint delivers on port 443, seen from this server. It need not be the one the local Caddy manages, e.g. behind another proxy or with split DNS.",
    caddyUnreachable: "Showing the last stored results.",
    emptyTitle: "No host names to check",
    emptyText:
      "As soon as Caddy serves sites over HTTPS, their certificates appear here.",
    listLabel: "Host names and their certificates",
    details: (host: string) => `Details for ${host}`,
    daysLeft,
    /** Remaining time; hours below one day. */
    timeLeft: (ms: number, days: number) =>
      ms > 0 && ms < 86_400_000
        ? ms < 3_600_000
          ? "< 1 h left"
          : `${Math.floor(ms / 3_600_000)} h left`
        : daysLeft(days),
    fields: {
      status: "Status",
      issuer: "Issuer",
      subject: "Subject",
      validFrom: "Valid from",
      validTo: "Valid until",
      daysLeft: "Remaining",
      sans: "Alternative names (SANs)",
      address: "Checked address",
      fingerprint: "SHA-256 fingerprint",
      lastSuccess: "Last successful check",
      lastAttempt: "Last attempt",
      problem: "Problem",
    },
    never: "Never",
    loading: "Loading certificates …",
    errorTitle: "Certificates could not be loaded",
    errorText:
      "The stored results are not available right now. Details are in the server log.",
    privateHelp:
      "Internal sites (split DNS, private addresses) are checked only for domains listed in CERT_CHECK_PRIVATE_DOMAINS.",
    charts: {
      statusTitle: "Status",
      expiryTitle: "Remaining validity",
      expiryNote: (
        critical: number,
        warning: number,
        criticalPercent: number,
        warningPercent: number,
      ) =>
        `Soonest expiry first. Marks per certificate at ${criticalPercent} % and ${warningPercent} % of its lifetime, at most ${critical} and ${warning} days before expiry.`,
      expiryEmpty:
        "No expiry dates yet: they appear after the first successful check.",
      today: "Today",
      days: (n: number) => plural(n, "day", "days"),
    },
  },
  runningSites: {
    https: "HTTPS",
    http: "HTTP",
    noTarget: "No target detected",
    form: "Form",
    manual: "Manual",
    login: "Login",
    edit: (host: string) => `Edit ${host}`,
    proxy: (upstreams: string) => `→ ${upstreams}`,
    files: (root: string | null) => (root ? `Files from ${root}` : "Files"),
    redirect: (status: number, location: string) =>
      `Redirect (${status}) to ${location}`,
    respond: (status: number) => `Fixed response (${status})`,
  },
  metrics: {
    title: "Metrics",
    loading: "Loading metrics …",
    errorTitle: "Metrics could not be loaded",
    errorText:
      "The metrics could not be loaded. Please try again. Details are in the server log.",
    range: "Time range",
    ranges: { "24h": "24 hours", "7d": "7 days", "30d": "30 days" },
    host: "Host",
    allHosts: "All hosts",
    requestsPerHour: "Requests per hour",
    requestsPerDay: "Requests per day",
    emptyTitle: "No traffic data yet",
    emptyText:
      "Metrics come from Caddy's access log. Add import access_log to your sites (see the README).",
    tiles: {
      requests: "Requests",
      traffic: "Traffic",
      serverErrors: "Server errors (5xx)",
      avgTime: "Avg. response time",
      requestCount: (n: string) => `${n} requests`,
      max: (value: string) => `max. ${value}`,
    },
    trend: {
      new: "new",
      versus: {
        "24h": "vs. previous 24 h",
        "7d": "vs. previous 7 days",
        "30d": "vs. previous 30 days",
      },
    },
    chart: {
      bar: (label: string, requests: string, errors: string) =>
        `${label}: ${requests} requests, ${errors} server errors`,
      requests: (n: string) => `${n} requests`,
      errors: (n: string) => `${n} server errors`,
      asTable: "As table",
      period: "Period",
      requestsColumn: "Requests",
      errorsColumn: "Server errors",
      errorMarks:
        "Dots: hours with server errors, size grows with the count. All values in the table.",
      hourLabel: (label: string) => label,
    },
    status: {
      heading: "Status codes",
      empty: "No requests in this period.",
      "2xx": "Success",
      "3xx": "Redirect",
      "4xx": "Client error",
      "5xx": "Server error",
      intro:
        "How the responses split up, and how each class and code ran over time.",
      classesHeading: "By class over time",
      classesNote: "Each chart has its own scale.",
      codesHeading: "By status code",
      peak: (value: string) => `peak ${value}`,
      share: (value: string) => `${value} of all`,
      seriesLabel: (name: string, total: string, peak: string) =>
        `${name}: ${total} requests, peak ${peak} per period`,
      code: "Code",
      meaning: "Meaning",
      requests: "Requests",
      shareColumn: "Share",
      peakColumn: "Peak",
      moreCodes: (n: number) =>
        `${n} more ${n === 1 ? "code" : "codes"} in the table`,
    },
    upstreams: {
      heading: "Traffic per upstream",
      intro:
        "Which upstream answered each request, measured from Caddy's access log.",
      window: (from: string, to: string) => `Measured ${from} – ${to}`,
      clipped: "Per-upstream data is kept for 14 days.",
      weightsNote:
        "Weights are configuration, not measured traffic; shares are measured.",
      empty:
        "No requests with upstream information in this period yet. Caddy records them once the site uses load balancing and imports access_log.",
      upstream: "Upstream",
      health: "Health",
      requests: "Requests",
      share: "Share",
      errors: "5xx",
      avgTime: "Avg. time",
      weight: "Weight (config)",
      overTime: "Over time",
      states: {
        healthy: "Healthy",
        unhealthy: "Unhealthy",
        disabled: "Disabled",
        unknown: "Unknown",
      },
      notConfigured: "no longer configured",
      notProxied: "No upstream",
      notProxiedHint:
        "Requests no upstream answered: rejected before proxying (e.g. basic auth) or none available.",
      healthNote:
        "Health as Caddy sees it right now (it refreshes every 10 s).",
      healthUnavailable: "Health unknown: Caddy's metrics could not be read.",
      seriesLabel: (name: string, total: string) =>
        `${name}: ${total} requests over time`,
    },
    sourceIps: {
      heading: "Top source IPs",
      intro:
        "Which addresses sent the most requests to each host, measured from Caddy's access log.",
      window: (from: string, to: string) => `Measured ${from} – ${to}`,
      clipped: "Source IPs are kept for 14 days.",
      empty: "No requests in this period.",
      ip: "Source IP",
      requests: "Requests",
      share: "Share of host",
      hostRequests: (n: string) => `${n} requests`,
      unknown: "Unknown (not logged)",
      showLogs: (ip: string, host: string) => `Logs of ${ip} for ${host}`,
      moreHosts: (n: number) =>
        `${n} more ${n === 1 ? "host" : "hosts"}: choose one in the host filter.`,
    },
    hosts: {
      heading: "Hosts",
      empty: "No requests in this period.",
      host: "Host",
      requests: "Requests",
      traffic: "Traffic",
      errors: "5xx",
      avgTime: "Avg. time",
    },
  },
  logs: {
    title: "Logs",
    loading: "Loading logs …",
    errorTitle: "Logs could not be loaded",
    errorText:
      "The logs could not be loaded. Please try again. Details are in the server log.",
    filter: "Filter logs",
    host: "Host",
    status: "Status",
    code: "Code",
    codePlaceholder: "e.g. 404",
    all: "All",
    pathContains: "Path contains",
    sourceIp: "Source IP",
    sourceIpPlaceholder: "e.g. 192.168.",
    sourceIpHint:
      "A complete address matches exactly, part of one (e.g. 192.168.) matches every address containing it.",
    sourceIpUnknown: "unknown",
    apply: "Filter",
    reset: "Reset",
    noMatchTitle: "No matching entries",
    noMatchText: "No requests in the last 14 days match these filters.",
    emptyTitle: "No logs yet",
    emptyText:
      "Caddy requests of the last 14 days appear here once the access log is read (see the README).",
    time: "Time",
    request: "Request",
    duration: "Duration",
    size: "Size",
    older: "Older entries",
  },
  settings: {
    title: "Settings",
    loading: "Loading settings …",
    errorTitle: "Settings could not be loaded",
    errorText:
      "The settings could not be loaded. Please try again. Details are in the server log.",
    proxyAuth: "Authentication is managed by an external reverse proxy.",
    appearance: {
      heading: "Appearance",
      description:
        "Light, dark or like your system. The choice applies to both designs.",
      systemHint: "Like your operating system.",
      lightHint: "Light surfaces, dark text.",
      darkHint: "Dark surfaces, light text.",
    },
    design: {
      heading: "Design",
      description:
        "Choose how Caddy Visualizer looks. Light and dark mode work in both designs and are set separately.",
      classic: "Classic",
      classicHint: "Graphite on white, colour only for deviations.",
      schematic: "Schematic",
      schematicHint: "Cool grey-white, navy and petrol, like a wiring diagram.",
    },
    language: {
      heading: "Language",
      description:
        "Language of the interface. Times and numbers follow the language.",
    },
    install: {
      heading: "Installation",
      description:
        "Install Caddy Visualizer on this device. It then runs without the address and browser bars.",
    },
    session: {
      heading: "Session",
      description: "Signs you out in this browser.",
    },
    caddy: {
      heading: "Caddy connection",
      connection: "Connection",
      connected: "Connected",
      notConfigured: "Not configured",
      lastSync: "Last successful sync",
      lastRevision: "Last applied revision",
      running: "Running configuration",
      matches: (n: number) => `Matches revision #${n}`,
      differs: (n: number) =>
        `Does not match revision #${n}, the last one applied by Caddy Visualizer. This is not a Caddy error: usually the Caddyfile was changed and reloaded outside. The next change here applies the current state again.`,
    },
    ingestion: {
      heading: "Access log",
      status: "Status",
      states: {
        idle: "Starting …",
        ok: "Reading",
        missing: "File not found",
        unreadable: "No read permission",
        error: "Reading failed",
        passive: "Another instance is reading",
        "lock-unavailable": "Managed directory not writable",
      },
      lastRun: "Last run",
      skipped: "Skipped lines",
      gaps: "Gaps",
      missingHelp:
        "Caddy does not write an access log here yet. Setup: README, section “Prepare Caddy”.",
      unreadableHelp:
        "The file is not readable for the manager (UID 1000), usually because Caddy created it before “mode 644” was in the Caddyfile. Run once:",
      lockUnavailableHelp:
        "The manager (UID 1000) cannot create its lock file in the managed directory, usually because the directory is missing (README, section “Prepare Caddy”) or belongs to root. Until then it neither reads the access log nor applies changes. Run once; it picks up the change within seconds:",
      clientIp: "Source IPs",
      clientIpDisabled: "not stored",
      clientIpDisabledHelp:
        "Storing source IPs is turned off (STORE_CLIENT_IP=false). New entries are stored without an IP. IPs already stored are not deleted; they expire with their log entries after 14 days.",
    },
  },
  config: {
    title: "Caddy Config",
    /** Texts of the "Klassisch" design (the Config page as on main). */
    classic: {
      heading: "Sites",
      intro:
        "Caddy reads its sites from two equal sources: your Caddyfile and the form sites. You edit both here.",
      caddyfileCard: {
        title: "Caddyfile",
        text: "Sites you write yourself, with everything Caddy can do.",
        action: "Edit Caddyfile",
      },
      formCard: {
        title: "Form sites",
        text: "Reverse proxies and redirects by form, written to sites.caddy.",
        none: "No form sites yet",
        count: (n: number, enabled: number) =>
          `${plural(n, "site", "sites")}, ${enabled} enabled`,
        action: "Add site",
      },
      siteCount: (n: number) => plural(n, "site", "sites"),
    },
    heading: "Routes",
    intro:
      "Each row is a hostname Caddy forwards to a target. Form sites are edited here, everything else in the Caddyfile.",
    openCaddyfile: "Open Caddyfile",
    routes: {
      label: "Routes",
      sourceCaddyfile: "Caddyfile",
      sourceForm: "Form",
      line: (n: number) => `Line ${n}`,
      lineLabel: (n: number, host: string) => `${host}: Caddyfile, line ${n}`,
      count: (n: number, enabled: number) =>
        `${plural(n, "form site", "form sites")}, ${enabled} enabled`,
    },
    inline: {
      heading: "New route",
      hostname: "Hostname",
      hostnamePlaceholder: "blog.example.lan",
      target: "Target",
      targetPlaceholder: "http://192.0.2.30:2368",
      tls: "TLS",
      submit: "Create route",
      submitting: "Creating …",
      more: "More options",
      error: "The route could not be created.",
    },
    pending: {
      heading: "Pending",
      intro:
        "Caddy checks everything before it goes live. If the check fails, the running revision stays active.",
      empty: "Nothing pending. Caddy runs what is stored.",
      emptyUnconfigured: "No Caddy connection – there is nothing to apply.",
      draft: "New route",
      draftNote: "not created yet",
      kinds: {
        added: "New route",
        removed: "Removed",
        enabled: "Enabled",
        disabled: "Disabled",
        changed: "Changed",
      },
      base: (n: number) => `Base: revision #${n}`,
      baseNone: "Base: nothing applied yet",
    },
    notices: {
      created: (host: string) => `${host} was created.`,
      updated: (host: string) => `Changes to ${host} were saved.`,
    },
    apply: {
      applied: "Caddy took the configuration.",
      failed:
        "Caddy did not take the configuration and keeps running the previous one.",
      pending: "Whether Caddy took the configuration is still being checked.",
      notConfigured:
        "The Caddy connection is not configured; the change is only stored.",
    },
    sync: {
      synced: "Caddy in sync",
      applying: "Applying …",
      checking: "Checking status",
      failed: "Apply failed",
      "recovery-required": "Status unclear",
      "out-of-sync": "Not applied",
      idle: "Nothing applied yet",
      "other-instance": "Another instance is active",
      "lock-unavailable": "Managed directory not writable",
      "not-configured": "Caddy connection not configured",
    },
    syncDetail: {
      appliedLine: (n: number, at: string | null) =>
        `Caddy runs revision #${n}${at ? `, applied ${at}` : ""}.`,
      noneApplied: "No revision has been applied successfully yet.",
      applying: "The stored configuration is being sent to Caddy right now.",
      checking: (n: number | string) =>
        `Revision #${n} still lacks Caddy's confirmation, e.g. after a restart of Caddy Visualizer.`,
      unclear: "The result of the last apply is unclear.",
      notTaken: "Caddy did not take the configuration.",
      outOfSync: "The stored configuration is not active in Caddy yet.",
      idle: "As soon as you save the Caddyfile or add a form site, the configuration is checked and applied to Caddy.",
      otherInstance:
        "Another Caddy Visualizer instance manages this Caddy configuration. This one stores changes but applies nothing. Only one instance may run.",
      lockUnavailable:
        "Caddy Visualizer cannot create its lock file in the managed directory (CADDY_MANAGED_DIR). Changes are stored but not applied. Make the directory writable for UID 1000; the access log card in the settings shows the command.",
      notConfigured:
        "Changes are only stored until the connection to Caddy is set up.",
      applyAgain: "Apply again",
      applyNow: "Apply now",
      checkStatus: "Check status",
    },
    revisionStatus: {
      pending: "Prepared",
      loading: "Loading",
      applied: "Applied",
      failed: "Failed",
      "recovery-required": "Unclear",
    },
    triggers: {
      "site-created": "Site added",
      "site-updated": "Site changed",
      "site-enabled": "Site enabled",
      "site-disabled": "Site disabled",
      "site-deleted": "Site deleted",
      retry: "Applied again",
      rollback: "Restored",
      "caddyfile-updated": "Caddyfile edited",
    },
    history: {
      heading: "History",
      text: (n: number) => `The last ${n} applies to Caddy`,
      lastApplied: "Last applied",
      rollbackTo: (n: number) => ` (to #${n})`,
    },
    rollback: {
      button: "Restore",
      title: (n: number) => `Restore revision #${n}?`,
      text: (date: string) =>
        `This configuration from ${date} becomes the current one again: the form sites are set to their state then and applied to Caddy. Later changes are replaced; they stay traceable in the history.`,
      summary: (n: number, enabled: number) =>
        `${plural(n, "form site", "form sites")}, ${enabled} enabled`,
      enabled: "enabled",
      disabled: "disabled",
      more: (n: number) => `and ${n} more`,
      none: "No form sites: all form sites are removed.",
      restoresMain: "The Caddyfile is set to this state as well.",
      failed: "The revision could not be restored.",
      notFound: "This revision does not exist.",
    },
    preview: {
      heading: "Generated configuration",
      text: "sites.caddy, generated from the stored enabled form sites. Read-only; it is sent to Caddy when applying. Password hashes are hidden.",
      ariaContent: "Content of sites.caddy",
      activeSites: (n: number) => plural(n, "enabled site", "enabled sites"),
      currentStatus: "Current status",
      lastApplied: "Last successful apply",
      revision: (n: number, at: string | null) =>
        `Revision #${n}${at ? `, ${at}` : ""}`,
      matches: " (matches this preview)",
      differs: "different configuration",
    },
    list: {
      hostname: "Hostname",
      upstream: "Upstream",
      target: "Target",
      tls: "TLS",
      basicAuth: "Basic auth",
      skipTlsVerify: "Certificate not verified",
      headers: (n: number) => plural(n, "header", "headers"),
      loadBalanced: (n: number) =>
        `Load balancing · ${plural(n, "upstream", "upstreams")}`,
      redirect: (code: number) => `Redirect ${code}`,
      redirectTo: "Redirect to",
      changed: "Changed",
      status: "Status",
      active: "Enabled",
      inactive: "Disabled",
      activeLabel: (host: string) => `${host} enabled`,
      edit: "Edit",
      editLabel: (host: string) => `Edit ${host}`,
      deleteLabel: (host: string) => `Delete ${host}`,
      enabledNotice: (host: string, enabled: boolean) =>
        `${host} was ${enabled ? "enabled" : "disabled"}.`,
      deletedNotice: (host: string) => `${host} was deleted.`,
      deleteTitle: "Delete site?",
      deleteText:
        "is removed from the form sites. This cannot be undone. To switch the site off temporarily, disable it instead.",
    },
    tls: {
      automatic: {
        short: "Automatic HTTPS",
        title: "Automatic (HTTPS)",
        description:
          "Caddy obtains a certificate and redirects HTTP to HTTPS. The hostname must resolve publicly.",
      },
      off: {
        short: "HTTP only",
        title: "HTTP",
        description:
          "No certificate; the site is only reachable via http://. For internal services.",
      },
    },
    editor: {
      newTitle: "Add site",
      newSubmit: "Create site",
      editTitle: "Edit site",
      editSubmit: "Save changes",
      hostnameHint:
        "The address of the site, without http:// and without a path.",
      upstreamHint:
        "Where Caddy forwards requests: http:// or https://, host or IP and an optional port.",
      skipTlsVerify: "Don't verify the upstream's certificate",
      skipTlsVerifyHint:
        "For internal HTTPS upstreams with a self-signed certificate. The connection stays encrypted, but Caddy accepts any certificate (tls_insecure_skip_verify).",
      upstreamHeaders: "Upstream headers",
      upstreamHeadersHint:
        "Additional HTTP headers sent to the upstream server.",
      headerName: "Header",
      headerValue: "Value",
      addHeader: "Add header",
      removeHeader: (row: number) => `Remove header ${row}`,
      headerPlaceholdersHint:
        "Values may use {remote_host}, {client_ip}, {scheme}, {host}, {hostport}, {port}, {method}, {uri}, {path}, {query}, {upstream_hostport} and {header.Name}, among others. A header set here replaces the incoming one.",
      headerSetByCaddy:
        "Caddy already sets this header; your value replaces Caddy's.",
      headerSensitive:
        "Looks like a credential: it is stored in plain text in the database, in sites.caddy and in the revision history.",
      enabled: "Enabled",
      enabledHint:
        "Disabled sites stay stored but are left out of the generated configuration.",
      kind: "Type",
      kinds: {
        proxy: {
          title: "Reverse proxy",
          description: "Caddy forwards requests to an upstream.",
        },
        redirect: {
          title: "Redirect",
          description: "Caddy answers with a redirect to another URL.",
        },
      },
      redirectTarget: "Target",
      redirectTargetHint:
        "Absolute URL with http:// or https://. Placeholders such as {uri} (path and query) or {path} carry over parts of the request.",
      redirectCode: "Type of redirect",
      redirectCodes: {
        301: {
          title: "301 Permanent",
          description: "Browsers cache it; may become GET.",
        },
        302: {
          title: "302 Temporary",
          description: "Not cached; may become GET.",
        },
        307: { title: "307 Temporary", description: "Keeps method and body." },
        308: { title: "308 Permanent", description: "Keeps method and body." },
      },
      basicAuth: "Enable basic auth",
      basicAuthHint:
        "Caddy asks for a user name and password before forwarding any request. Requires HTTPS.",
      basicAuthActive:
        "Basic auth is active. The password is stored as a hash only.",
      username: "User name",
      usernameHint: "Letters, digits, dot, hyphen and underscore.",
      password: "Password",
      newPassword: "New password",
      passwordHint: (min: number) => `At least ${min} characters.`,
      keepPasswordHint: (min: number) =>
        `Leave empty to keep the current password. A new one needs at least ${min} characters.`,
      showPassword: "Show password",
      hidePassword: "Hide password",
      generatePassword: "Generate",
      generatedNotice:
        "Password generated. Note it down now: it cannot be shown again after saving.",
      lb: {
        title: "Load balancing",
        hint: "Distribute requests across several upstreams. Caddy does the balancing itself (reverse_proxy).",
        upstreams: "Upstreams",
        upstreamsHint:
          "In order: the first one is shown in lists, and the “First” policy prefers the top ones. Disabled upstreams stay stored but receive no traffic.",
        upstream: (n: number) => `Upstream ${n}`,
        address: "Address",
        label: "Label (optional)",
        weight: "Weight",
        weightHint: "Relative share of new requests; 0 = none.",
        enabled: "Enabled",
        add: "Add upstream",
        remove: (n: number) => `Remove upstream ${n}`,
        moveUp: (n: number) => `Move upstream ${n} up`,
        moveDown: (n: number) => `Move upstream ${n} down`,
        policy: "Policy",
        policies: {
          random: {
            title: "Random",
            description: "Picks an upstream at random (Caddy's default).",
          },
          round_robin: {
            title: "Round robin",
            description: "Takes the upstreams in turn.",
          },
          weighted_round_robin: {
            title: "Weighted round robin",
            description:
              "In turn, in proportion to the weights. The weights are a configuration, not measured traffic.",
          },
          least_conn: {
            title: "Least connections",
            description: "Picks the upstream with the fewest open requests.",
          },
          first: {
            title: "First available",
            description:
              "Always the first available upstream in list order: failover. Use with health checks.",
          },
          ip_hash: {
            title: "IP hash",
            description:
              "The same client IP goes to the same upstream (IP of the direct peer).",
          },
          uri_hash: {
            title: "URI hash",
            description: "The same path and query go to the same upstream.",
          },
          header: {
            title: "Header hash",
            description:
              "The same value of a request header goes to the same upstream; without the header: random.",
          },
          cookie: {
            title: "Cookie (sticky sessions)",
            description:
              "Caddy sets a cookie that keeps a client on its upstream; without it: random.",
          },
        },
        header: "Header",
        headerHint: "Name of the request header to hash, e.g. X-Tenant.",
        cookie: "Cookie name",
        cookieHint:
          "Caddy sets this cookie (HMAC of the upstream address, no secret).",
        advanced: "Health checks and retries",
        advancedHint: "Optional. Off by default.",
        active: "Active health checks",
        activeHint:
          "Caddy requests a path on every upstream at an interval and takes failing ones out of rotation.",
        healthUri: "Path",
        healthInterval: "Interval",
        healthTimeout: "Timeout",
        healthStatus: "Expected status",
        healthFails: "Failures until unhealthy",
        healthPasses: "Passes until healthy",
        failsPassesHint: "Values other than 1 need Caddy 2.8 or newer.",
        passive: "Passive health checks",
        passiveHint:
          "Caddy counts failed requests and takes an upstream out of rotation for a while.",
        failDuration: "Remember failures for",
        maxFails: "Failures until unhealthy",
        unhealthyStatus: "Status codes counted as failure",
        unhealthyStatusHint: "Optional, e.g. 5xx or 502 503.",
        unhealthyLatency: "Response time counted as failure",
        optionalHint: "Optional.",
        retries: "Retries",
        retriesHint:
          "When an upstream is unavailable, Caddy tries another one. A request that never reached an upstream is always safe to retry.",
        retryCount: "Retries",
        tryDuration: "Keep trying for",
        tryInterval: "Wait between tries",
        retryMethods: "Methods that may be retried",
        retryWarning:
          "Only idempotent methods can be chosen: retrying a POST or PATCH that already reached an upstream could run it twice (e.g. a duplicate order).",
      },
      rateLimit: "Rate limiting",
      rateLimitHint:
        "Caddy answers requests above a limit with 429 Too Many Requests and a Retry-After header. Each rule counts on its own, per client and per Caddy instance; counters are kept in memory.",
      rateLimitModule: {
        available: "Module installed",
        missing: "Module missing",
        unknown: "Module status unknown",
      },
      rateLimitMissing:
        "The running Caddy does not include the rate limit module (github.com/mholt/caddy-ratelimit). Build a Caddy image with it, see docs/rate-limiting.md. Existing rules can still be disabled or removed.",
      rateLimitUnknown:
        "Caddy could not be asked whether the rate limit module is installed. New rules can be added once Caddy is reachable.",
      ruleName: "Name",
      ruleEnabled: "Active",
      rulePath: "Path",
      rulePathHint:
        "Empty: every request. * as wildcard, e.g. /api/* or /login.",
      ruleEvents: "Requests",
      ruleWindow: "Per",
      ruleWindowHint: "e.g. 30s, 1m or 1h",
      ruleKey: "Count per",
      ruleKeyName: { header: "Header name", cookie: "Cookie name" },
      ruleKeys: {
        remote_ip: {
          title: "Remote IP",
          hint: "Address of the direct connection; cannot be spoofed. Behind another proxy or a shared NAT, all of its clients share one limit. IPv6 counts per /64.",
        },
        client_ip: {
          title: "Client IP",
          hint: "Client address from X-Forwarded-For, but only from proxies listed in trusted_proxies of your Caddyfile; without that, the address of the connection. IPv6 counts per /64.",
        },
        header: {
          title: "Request header",
          hint: "Value of a request header, e.g. an API key. Chosen by the client: it tells clients apart but does not stop one that changes it. Requests without it share one limit.",
        },
        cookie: {
          title: "Cookie",
          hint: "Value of a cookie, e.g. a session. Chosen by the client: it tells clients apart but does not stop one that changes it. Requests without it share one limit.",
        },
        site: {
          title: "All clients together",
          hint: "One shared limit for every client of this site (or path).",
        },
      },
      addRule: "Add rule",
      removeRule: (row: number) => `Remove rule ${row}`,
    },
    accessLog: {
      heading: "Access log for Caddyfile sites",
      text: "Sites in your Caddyfile only appear in metrics and logs when they import the access_log snippet. Caddy Visualizer adds the line for you; Caddy checks the result first, and every change can be rolled back.",
      enableAll: (n: number) =>
        `Enable for all (${plural(n, "site", "sites")})`,
      enableSelected: (n: number) => `Enable for selection (${n})`,
      allActive: "All sites in your Caddyfile write to the access log.",
      active: "Active",
      oneLine: "On one line: add it in the editor",
      snippetBelow:
        "Above the (access_log) snippet: move the snippet up in the editor",
      line: (n: number) => `Line ${n}`,
      select: (sites: string) => `Select ${sites}`,
      snippetMissing:
        "Your Caddyfile does not define the (access_log) snippet yet. Add it first (see README, “Prepare Caddy”).",
      saved: "import access_log was added.",
    },
    notFound: {
      title: "Site not found",
      text: "This site does not exist (anymore). Maybe it was deleted in the meantime.",
    },
    error: {
      title: "The Caddy configuration could not be loaded",
      text: "Loading the sites failed. Please try again.",
    },
    loading: "Loading sites …",
  },
  caddyfile: {
    title: "Caddyfile",
    heading: "Edit Caddyfile",
    intro:
      "Caddy's main Caddyfile, where it lives on the server. “Check” lets Caddy validate the text without changing anything. “Save & apply” loads it and writes the file only once Caddy accepted it.",
    rules:
      "The admin setting in the global block and the line import /config/manager/sites.caddy must stay.",
    replaced:
      "The Caddyfile was replaced on the server by a new file (e.g. by an editor that renames on save). Caddy and Caddy Visualizer still see the old version. Recreate both containers before saving here.",
    notWritable:
      "Caddy Visualizer (UID 1000) cannot write the Caddyfile. Checking works, saving does not. See the README, section “Prepare Caddy”.",
    unreadable: (path: string) => `The Caddyfile ${path} could not be read.`,
    content: "Content of the Caddyfile",
    check: "Check",
    save: "Save & apply",
    dirty: "Unsaved changes",
    clean: "Matches the file",
    accepted: "Caddy accepts the configuration.",
    unchanged: " No changes compared to the file.",
    saved: "The Caddyfile was saved. ",
    notSaved: "The Caddyfile was not changed. ",
    diffLabel: "Changes compared to the file",
    tooLarge: "The change is too large to compare.",
    skipped: (n: number) =>
      `⋯ ${plural(n, "unchanged line", "unchanged lines")}`,
    conflict:
      "The Caddyfile was changed elsewhere in the meantime. Please reload the page; copy your input first.",
    nothingToSave: "No changes compared to the file.",
  },
  actions: {
    siteSaveFailed: "The site could not be saved. Please try again.",
    changeFailed: "The change could not be saved. Please try again.",
    deleteFailed: "The site could not be deleted. Please try again.",
    siteGone: "This site no longer exists. The list was refreshed.",
    siteConflict:
      "The site was updated by another change in the meantime. Please reload the page.",
  },
  codes: {
    "validation.required": "Please enter a value.",
    "validation.tls": "Please choose a valid TLS mode.",
    "validation.enabled": "Invalid value for “enabled”.",
    "validation.invalid": "Invalid input.",
    "hostname.required": "Please enter a hostname.",
    "hostname.scheme":
      "Please enter only the hostname, without http:// or https://.",
    "hostname.whitespace": "The hostname must not contain spaces.",
    "hostname.path": "The hostname must not contain a path.",
    "hostname.wildcard":
      "Wildcard hostnames (*.example.com) are not supported yet.",
    "hostname.port": "The hostname must not contain a port.",
    "hostname.tooLong": "The hostname may have at most 253 characters.",
    "hostname.invalid":
      "Please enter a valid hostname (letters a–z, digits, hyphens and dots, e.g. app.example.com).",
    "hostname.incomplete":
      "Please enter a complete hostname with a domain, e.g. app.example.com.",
    "hostname.ip":
      "IP addresses are not supported as site address. Please enter a hostname.",
    "upstream.required":
      "Please enter an upstream, e.g. http://192.168.1.20:8080.",
    "upstream.characters":
      "The upstream must not contain spaces, line breaks or non-ASCII characters.",
    "upstream.scheme": "The upstream must start with http:// or https://.",
    "upstream.credentials":
      "The upstream must not contain credentials (user@).",
    "upstream.path": "The upstream must not contain a path, query or fragment.",
    "upstream.host":
      "Please enter a valid upstream host (hostname, IPv4 or IPv6 address).",
    "upstream.port": "The port must be a number between 1 and 65535.",
    "upstream.skipVerifyNeedsHttps":
      "Skipping the certificate check needs an https:// upstream.",
    "header.nameRequired": "Please enter a header name.",
    "header.nameTooLong": "The header name may have at most 100 characters.",
    "header.nameInvalid":
      "Please enter a valid header name: letters, digits and hyphens (e.g. X-Real-IP), starting with a letter or digit.",
    "header.nameReserved": (p: P) =>
      `${p.name} controls the connection itself and cannot be set here.`,
    "header.duplicate": (p: P) =>
      `${p.name} is already set above (header names ignore case).`,
    "header.tooMany": (p: P) => `At most ${p.max} headers per site.`,
    "rateLimit.nameRequired": "Please enter a name.",
    "rateLimit.nameInvalid": (p: P) =>
      `Lower-case letters, digits and hyphens, at most ${p.max} characters.`,
    "rateLimit.nameDuplicate": (p: P) =>
      `Another rule is already called “${p.name}”.`,
    "rateLimit.pathInvalid":
      "A path starts with / and contains no spaces, quotes, braces or #.",
    "rateLimit.eventsInvalid": (p: P) => `A whole number from 1 to ${p.max}.`,
    "rateLimit.windowInvalid": "A duration from 1s to 24h, e.g. 30s, 1m or 1h.",
    "rateLimit.keyNameRequired": "Please enter a name.",
    "rateLimit.keyNameInvalid":
      "Letters, digits, hyphen and underscore only, starting with a letter or digit.",
    "rateLimit.tooMany": (p: P) => `At most ${p.max} rules per site.`,
    "rateLimit.moduleMissing":
      "The running Caddy has no rate limit module (github.com/mholt/caddy-ratelimit). Install it, or disable the rate limit rules.",
    "header.valueRequired": "Please enter a value.",
    "header.valueTooLong": "The value may have at most 1024 characters.",
    "header.valueControl":
      "The value must not contain line breaks or control characters.",
    "header.valueAscii":
      "The value may only contain ASCII characters (no umlauts or emoji).",
    "header.valueBackslash":
      "A backslash must not stand before a quote or at the end.",
    "header.valuePlaceholder":
      "Curly braces are only allowed for supported placeholders such as {remote_host} or {header.Name}.",
    "lb.policy": "Please choose a load balancing policy.",
    "lb.duplicate": "This upstream is already in the list.",
    "lb.mixedSchemes":
      "All upstreams must use the same scheme (all http:// or all https://).",
    "lb.label": (p: P) =>
      `The label may have at most ${p.max} characters and no line breaks.`,
    "lb.weight": (p: P) => `Please enter a whole number from 0 to ${p.max}.`,
    "lb.backendsCount": (p: P) =>
      `Load balancing needs ${p.min} to ${p.max} upstreams. For a single upstream, turn load balancing off.`,
    "lb.noneEnabled": "At least one upstream must be enabled.",
    "lb.weightsZero": "At least one enabled upstream needs a weight above 0.",
    "lb.cookie":
      "Please enter a cookie name: letters, digits, hyphen and underscore, starting with a letter or digit.",
    "lb.duration": (p: P) =>
      `Please enter a duration from ${p.min} to ${p.max}, e.g. 250ms, 10s, 5m or 1h.`,
    "lb.healthUri":
      "Please enter a path starting with /, e.g. /health (an optional query is allowed; no spaces, braces or #).",
    "lb.status":
      "Please enter a status code such as 200 or a class such as 2xx.",
    "lb.statusList": (p: P) =>
      `Please enter up to ${p.max} status codes or classes, e.g. 5xx 429.`,
    "lb.count": (p: P) =>
      `Please enter a whole number from ${p.min} to ${p.max}.`,
    "lb.retryMethods": "Please choose at least one method that may be retried.",
    "lb.retryLimit":
      "Please enter a number of retries or a duration (or both).",
    "site.duplicate": "A site with this hostname already exists.",
    "accessLog.snippetMissing":
      "The Caddyfile does not define the (access_log) snippet; nothing was changed.",
    "accessLog.nothingToAdd": "The selected sites import access_log already.",
    "validation.kind": "Please choose reverse proxy or redirect.",
    "redirect.targetRequired": "Please enter a target URL.",
    "redirect.targetTooLong": ({ max }: P) =>
      `The target may have at most ${max} characters.`,
    "redirect.targetScheme":
      "The target must start with http:// or https://, e.g. https://www.example.com{uri}.",
    "redirect.targetChars":
      "The target may only contain URL characters and the placeholders {uri}, {path}, {query}, {host}, {hostport} and {scheme} (no spaces, quotes or #).",
    "redirect.targetInvalid": "This is not a valid URL with a host.",
    "redirect.code": "Please choose 301, 302, 307 or 308.",
    "redirect.noBasicAuth":
      "Basic auth is not available for redirects: Caddy would redirect before asking for credentials.",
    "basicAuth.usernameRequired": "Please enter a user name.",
    "basicAuth.usernameTooLong": ({ max }: P) =>
      `The user name may have at most ${max} characters.`,
    "basicAuth.usernameChars":
      "The user name may only contain letters, digits, dot, hyphen and underscore, starting with a letter or digit.",
    "basicAuth.passwordRequired": "Please enter a password.",
    "basicAuth.passwordTooShort": ({ min }: P) =>
      `The password needs at least ${min} characters.`,
    "basicAuth.passwordTooLong": ({ max }: P) =>
      `The password may be at most ${max} bytes long (fewer characters with umlauts or emoji).`,
    "basicAuth.passwordChars":
      "The password must not contain control characters.",
    "basicAuth.requiresHttps":
      "Basic auth needs HTTPS: without it, user name and password travel unencrypted. Choose “Automatic (HTTPS)”.",
    "rollback.invalidSnapshot":
      "The stored state of this revision is invalid and cannot be restored.",
    "overview.previewFailed":
      "The preview could not be generated because stored site data is invalid.",
    "main.invalidPath": "Invalid import path.",
    "main.importMissing": (p: P) =>
      `The Caddyfile must contain the line “import ${p.path}” exactly once.`,
    "main.sitesImportMissing": (p: P) =>
      `The Caddyfile must contain the line “import ${p.path}” exactly once; it holds the form sites.`,
    "main.adminChanged":
      "The admin setting in the global block cannot be changed here, or Caddy Visualizer would lose its connection to Caddy. Change it via SSH if needed.",
    "main.missing": "The content is missing.",
    "main.tooLarge": (p: P) => `The Caddyfile is larger than ${p.kib} KiB.`,
    "main.nul": "The content contains a null byte.",
    "apply.mainUnreadable": "The main Caddyfile could not be read.",
    "apply.staging": "The configuration file could not be prepared.",
    "apply.rejected": "Caddy could not take the configuration.",
    "apply.unreachable":
      "Caddy is not reachable or does not answer. Nothing was changed in the running configuration.",
    "apply.notTaken":
      "Caddy did not take the configuration and keeps running the previous one.",
    "apply.unknownOutcome":
      "Whether Caddy took the configuration is still unclear. The status is checked again.",
    "apply.ambiguous":
      "The running Caddy configuration matches neither this nor the previous revision, e.g. after a manual change. Please apply again.",
    "apply.promoteFailed":
      "Caddy took the configuration, but the files could not be updated. A restart of Caddy would load the previous state.",
    "apply.aborted":
      "Aborted before Caddy was contacted (Caddy Visualizer was restarted).",
    "apply.superseded":
      "Outcome no longer determinable; there is a newer revision.",
    "apply.invalidSites":
      "The stored sites are invalid. Nothing was sent to Caddy.",
    "apply.internal":
      "An internal error occurred while applying. Nothing was sent to Caddy.",
    "apply.manualConflict": (p: P) =>
      `The hostname ${p.hostname} is already used in the Caddyfile${p.pattern === p.hostname ? "" : ` (${p.pattern})`}. Form sites must not override sites there.`,
    "apply.otherInstance":
      "Another Caddy Visualizer instance manages this configuration. Nothing was sent to Caddy here.",
    "apply.lockUnavailable":
      "The managed directory is not writable for Caddy Visualizer (lock file). Nothing was sent to Caddy.",
    "apply.rollbackSource":
      "Only revisions that were applied successfully once can be restored.",
    "apply.mainConflict":
      "The Caddyfile was changed elsewhere in the meantime. Please reload the page; copy your input first.",
    "apply.mainChanged":
      "Caddy took the configuration, but the Caddyfile was changed elsewhere meanwhile and was therefore not overwritten.",
    "apply.duplicateAddress": (p: P) =>
      `The site address ${p.address} is already defined in the Caddy configuration, e.g. in the Caddyfile.`,
    "apply.notConfigured": "The Caddy connection is not configured.",
    "caddy.timeout": "Caddy did not answer in time.",
    "caddy.unreachable": "Caddy's admin API is not reachable.",
    "caddy.rejected": (p: P) =>
      `Caddy rejected the request (HTTP ${p.status}).`,
    "caddy.invalidResponse": "Caddy returned an unexpected response.",
    "ingestion.gap":
      "A rotated log file was already deleted; entries in between are missing.",
    "cert.dnsTimeout": "The DNS lookup did not answer in time.",
    "cert.dnsNotFound": "The host name does not resolve (no DNS record).",
    "cert.dnsFailed": "The DNS lookup failed.",
    "cert.addressForbidden": (p: P) =>
      `Resolves to ${p.address} (loopback, link-local or reserved). Such addresses are never checked.`,
    "cert.addressPrivate": (p: P) =>
      `Resolves to the private address ${p.address}. To check internal sites, add their domain to CERT_CHECK_PRIVATE_DOMAINS.`,
    "cert.timeout": "No TLS answer in time on port 443.",
    "cert.refused": "Connection to port 443 refused.",
    "cert.networkUnreachable": "The address is not reachable from this server.",
    "cert.connectFailed": (p: P) => `Connection failed (${p.detail}).`,
    "cert.handshakeFailed": (p: P) =>
      `TLS handshake failed (${p.detail}). Often the server has no certificate for this name yet.`,
    "cert.noCertificate": "The server sent no certificate.",
    "cert.expired": "The certificate has expired.",
    "cert.notYetValid": "The certificate is not valid yet.",
    "cert.hostname": (p: P) =>
      `The certificate does not cover the host name ${p.hostname}.`,
    "cert.untrusted": (p: P) =>
      `The certificate chain is not trusted (${p.detail}), e.g. a self-signed or internal CA certificate.`,
    "cert.rejected": (p: P) => `The certificate was rejected (${p.detail}).`,
    "cert.checkFailed": "The check failed unexpectedly.",
    "cert.runDone": (p: P) =>
      `${plural(Number(p.n), "host name", "host names")} checked.`,
    "cert.runRecent": "Just checked; showing that result.",
  },
};

export type Messages = typeof en;
