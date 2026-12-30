/**
 * Démarrage du serveur Next.js (lot 1C.8) : si RESEND_API_KEY est absente, un avertissement
 * unique signale que le canal email est désactivé. Aucun envoi, aucune exception.
 * Lot 8 (8.1) : sur un serveur d'essai, une bannière rappelle que rien n'est réel. Le refus de EV_INTEGRATIONS=fake
 * reste au premier appel (getServerEnv, registre), prouvé contre le build par scripts/e2e/fake-prod.mjs.
 * Lot 9 bis (I3, arbitrage A9) : en mode réel (hors simulation, sans EV_INTEGRATIONS=fake, SamirPay hors boucle
 * locale), une ligne [réel] prévient que l'argent est réel, et le démarrage est refusé si NEXT_PUBLIC_APP_URL n'est pas
 * en https (lib/integrations/real-mode.ts). Next 14.2 n'appelle register() qu'à la préparation du serveur, à la première
 * requête, et une exception y est seulement journalisée (« Failed to prepare server ») sans arrêter le processus : le
 * refus est donc écrit sur la sortie d'erreur puis le processus sort en code 1 (scripts/e2e/fake-prod.mjs, troisième lancement).
 */
export async function register() {
    if (process.env.NEXT_RUNTIME !== 'nodejs') return;
    const { emailChannelAvailable } = await import('./lib/notifications/channels');
    emailChannelAvailable();
    const { isSimulationRun } = await import('./lib/integrations/simulation');
    if (isSimulationRun()) console.warn('[essai] Intégrations simulées : aucun SMS ni paiement réel.');
    const { realRunStartup, REAL_BANNER } = await import('./lib/integrations/real-mode');
    const real = realRunStartup(process.env);
    if (real.refusal) {
        console.error(real.refusal);
        process.exit(1);
    }
    if (real.banner) console.warn(REAL_BANNER);
    // Lot « Avis », phase 2 (C3) : en production, adresse de l'application de 27 caractères au plus (SMS d'un seul segment)
    const { appUrlStartupProblem } = await import('./lib/notifications/app-url-guard');
    const urlProblem = appUrlStartupProblem(process.env);
    if (urlProblem) {
        console.error(urlProblem);
        process.exit(1);
    }
    // Lot P1-bis (M-6) : délai SamirPay au-delà duquel la tâche des paiements n'enverrait plus rien
    const { gatewayTimeoutStartupProblem } = await import('./lib/payments/pass-budget');
    const timeoutProblem = gatewayTimeoutStartupProblem(process.env);
    if (timeoutProblem) {
        console.error(timeoutProblem);
        process.exit(1);
    }
    // Lot 9 quater (F3 : AUD-39) : en production réelle, aucune origine push en http ni sur un hôte local
    const { pushOriginsStartupProblem } = await import('./lib/push/endpoints');
    const pushProblem = pushOriginsStartupProblem(process.env);
    if (pushProblem) {
        console.error(pushProblem);
        process.exit(1);
    }
}

/**
 * Lot « Préparation de la production » : chaque erreur non rattrapée du serveur
 * (route ou rendu) est enregistrée, assainie, dans le suivi des erreurs
 * (`app_error_record`) — jamais l'inverse : un échec du suivi ne change ni la
 * réponse ni le journal de Next, qui garde son propre relevé.
 */
export async function onRequestError(
    err: unknown,
    request: { path: string; method: string },
    _context: { routerKind: string; routePath: string; routeType: string },
) {
    try {
        const { recordAppError } = await import('./lib/observability/app-errors.server');
        const error = err instanceof Error ? err : new Error(String(err));
        await recordAppError({ source: 'SERVER', name: error.name, message: error.message, path: request.path });
    } catch {
        // Le suivi ne doit jamais empêcher la réponse d'erreur de partir.
    }
}
