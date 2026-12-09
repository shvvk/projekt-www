// Konfiguracja CookieConsent v3 (https://github.com/orestbida/cookieconsent)
// Skrypty analityczne (Google Analytics, Microsoft Clarity) mają w HTML
// type="text/plain" data-category="analytics" i uruchamiają się dopiero po zgodzie.

CookieConsent.run({
    guiOptions: {
        consentModal: {
            layout: 'box',
            position: 'bottom right',
            equalWeightButtons: true,
            flipButtons: false
        },
        preferencesModal: {
            layout: 'box',
            equalWeightButtons: true
        }
    },

    categories: {
        necessary: {
            enabled: true,
            readOnly: true
        },
        analytics: {
            autoClear: {
                cookies: [
                    { name: /^_ga/ },   // Google Analytics
                    { name: '_gid' },
                    { name: /^_cl/ },   // Microsoft Clarity (_clck, _clsk)
                    { name: 'MUID' }
                ]
            },
            services: {
                ga: {
                    label: 'Google Analytics'
                },
                clarity: {
                    label: 'Microsoft Clarity'
                }
            }
        }
    },

    language: {
        default: 'pl',
        translations: {
            pl: {
                consentModal: {
                    title: 'Używamy plików cookie',
                    description: 'Strona używa niezbędnych plików cookie do działania oraz, za Twoją zgodą, analitycznych plików cookie, które pomagają nam zrozumieć, jak korzystasz ze strony.',
                    acceptAllBtn: 'Akceptuj wszystkie',
                    acceptNecessaryBtn: 'Odrzuć wszystkie',
                    showPreferencesBtn: 'Zarządzaj ustawieniami',
                    footer: '<a href="privacy.html">Polityka prywatności</a>'
                },
                preferencesModal: {
                    title: 'Ustawienia plików cookie',
                    acceptAllBtn: 'Akceptuj wszystkie',
                    acceptNecessaryBtn: 'Odrzuć wszystkie',
                    savePreferencesBtn: 'Zapisz ustawienia',
                    closeIconLabel: 'Zamknij',
                    serviceCounterLabel: 'usługa|usługi',
                    sections: [
                        {
                            title: 'Twoja prywatność',
                            description: 'Możesz wybrać, na które kategorie plików cookie się zgadzasz. Zgodę możesz w każdej chwili zmienić przyciskiem „Ustawienia cookies” w stopce strony.'
                        },
                        {
                            title: 'Niezbędne <span class="pm__badge">Zawsze włączone</span>',
                            description: 'Te pliki cookie są potrzebne do prawidłowego działania strony, np. do zapamiętania Twojego wyboru dotyczącego cookies. Nie można ich wyłączyć.',
                            linkedCategory: 'necessary'
                        },
                        {
                            title: 'Analityczne',
                            description: 'Pomagają nam mierzyć ruch i sposób korzystania ze strony (Google Analytics, Microsoft Clarity). Dane są zbierane anonimowo.',
                            linkedCategory: 'analytics',
                            cookieTable: {
                                caption: 'Lista plików cookie',
                                headers: {
                                    name: 'Nazwa',
                                    domain: 'Usługa',
                                    description: 'Opis',
                                    expiration: 'Ważność'
                                },
                                body: [
                                    { name: '_ga', domain: 'Google Analytics', description: 'Rozróżnia użytkowników', expiration: '2 lata' },
                                    { name: '_ga_*', domain: 'Google Analytics', description: 'Przechowuje stan sesji', expiration: '2 lata' },
                                    { name: '_clck', domain: 'Microsoft Clarity', description: 'Identyfikator użytkownika Clarity', expiration: '1 rok' },
                                    { name: '_clsk', domain: 'Microsoft Clarity', description: 'Łączy odsłony w jedną sesję', expiration: '1 dzień' }
                                ]
                            }
                        },
                        {
                            title: 'Więcej informacji',
                            description: 'Masz pytania? <a href="kontakt.html">Skontaktuj się z nami</a> lub przeczytaj <a href="privacy.html">politykę prywatności</a>.'
                        }
                    ]
                }
            }
        }
    }
});
