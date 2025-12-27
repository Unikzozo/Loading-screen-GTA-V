// Server Configuration
const serverConfig = {
    name: "Your Server Name", // Change this to your server name
    logo: "images/server-logo.png", // Path to your logo (optional, leave empty if no logo)
    // If no logo, the container will be automatically hidden
};

// Language Configuration
// 'fr' for French, 'en' for English
let currentLanguage = 'en'; // Default language

// Audio Configuration
const audioConfig = {
    enabled: true, // Enable/disable audio
    volume: 0.3, // Volume between 0 and 1 (30% default)
    fadeInDuration: 2000, // Fade in duration in ms (2 seconds)
    file: 'audio/loading-music.mp3' // Path to your audio file
    // Supported formats: .mp3, .ogg, .wav
    // NOTE: Audio requires an HTTP server (not file://) to work properly
    // Use a local server like: python -m http.server 8000
};

// Background images list (add your own images in the images/ folder)
// Format: 'images/image-name.jpg' or 'images/image-name.png' (both formats supported)
// You can use free images from Unsplash, Pexels, etc.
const backgroundImages = [
    // PNG images automatically detected - at least 4 images
    'images/city-1.png',
    'images/city-2.png',
    'images/city-3.png',
    'images/city-4.png'
    // If city images don't work, you can use: 'images/image_test_1.png', etc.
];

// Overlay images array (transparent images)
const overlayImages = [
    // Add your transparent images here - must match the order of backgroundImages
    'images/votre-image-1.png', // For background 1
    'images/votre-image-2.png', // For background 2
    'images/votre-image-3.png', // For background 3
    'images/votre-image-4.png'  // For background 4
];

// Overlay images configuration
const overlayConfig = {
    enabled: true, // Enable/disable overlay images
    verticalPosition: 'bottom', // Position at bottom
    size: 'large' // 'small', 'medium', 'large', or {width: '300px', height: '300px'}
};

// Variables
let currentTipIndex = 0;
let currentImageIndex = 0;
let progress = 0;
let tipsInterval;
let progressInterval;
let imageInterval;
let backgroundAudio;
let overlayInitialized = false; // Prevent duplicate overlay initialization

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeLoading();
});

function initializeLoading() {
    // Initialize server configuration / Initialiser la configuration du serveur
    initializeServerConfig();
    
    // Initialize language / Initialiser la langue
    initializeLanguage();
    
    // Initialize audio / Initialiser l'audio
    initializeAudio();
    
    // Initialize background images / Initialiser les images de fond
    initializeBackgroundImages();
    
    // Initialize overlay images / Initialiser les images overlay
    initializeOverlayImages();
    
    // Display first tip / Afficher le premier tip
    updateTip();
    
    // Change tips every 3 seconds / Changer les tips toutes les 3 secondes
    tipsInterval = setInterval(updateTip, 3000);
    
    // Simulate loading / Simuler le chargement
    simulateLoading();
}

function initializeServerConfig() {
    // Configure server name
    const serverNameEl = document.getElementById('serverName');
    if (serverNameEl && serverConfig.name) {
        serverNameEl.textContent = serverConfig.name;
    }
    
    // Configure server logo
    const serverLogoEl = document.getElementById('serverLogo');
    const serverLogoContainer = document.getElementById('serverLogoContainer');
    
    if (serverLogoEl && serverConfig.logo) {
        // Show container first
        if (serverLogoContainer) {
            serverLogoContainer.style.display = 'block';
        }
        serverLogoEl.src = serverConfig.logo;
        serverLogoEl.onerror = function() {
            // Hide container if logo doesn't exist
            console.warn('Server logo not found:', serverConfig.logo);
            if (serverLogoContainer) {
                serverLogoContainer.style.display = 'none';
            }
        };
        serverLogoEl.onload = function() {
            // Ensure container is visible when logo loads
            if (serverLogoContainer) {
                serverLogoContainer.style.display = 'block';
            }
        };
    } else if (serverLogoContainer) {
        serverLogoContainer.style.display = 'none';
    }
}

function initializeLanguage() {
    setLanguage(currentLanguage);
}

function setLanguage(lang) {
    if (!translations[lang]) {
        console.warn(`Language ${lang} not found, using 'en' as default`);
        lang = 'en';
    }
    
    currentLanguage = lang;
    const t = translations[lang];
    
    // Update server name (if not manually set)
    const serverNameEl = document.getElementById('serverName');
    if (serverNameEl && (!serverConfig.name || serverConfig.name === "Your Server Name" || serverConfig.name === "Votre Nom de Serveur")) {
        serverNameEl.textContent = t.serverName;
    }
    
    // Update tip label
    const tipLabelEl = document.getElementById('tipLabel');
    if (tipLabelEl) {
        tipLabelEl.textContent = t.tipLabel;
    }
    
    // Update loading text
    const tipsTextEl = document.getElementById('tipsText');
    if (tipsTextEl) {
        tipsTextEl.textContent = t.loading;
    }
    
    // Update tips
    if (window.tips) {
        window.tips = t.tips;
    }
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
}

function initializeAudio() {
    if (!audioConfig.enabled) return;
    
    backgroundAudio = document.getElementById('backgroundAudio');
    
    if (!backgroundAudio) {
        console.warn('Élément audio non trouvé');
        return;
    }
    
    // Check if in file:// mode (CORS issue) / Vérifier si on est en mode file:// (problème CORS)
    const isFileProtocol = window.location.protocol === 'file:';
    if (isFileProtocol) {
        console.warn('File:// mode detected. Audio requires HTTP server. / Mode file:// détecté. L\'audio nécessite un serveur HTTP.');
        console.warn('Use local server: python -m http.server 8000 / Utilisez un serveur local: python -m http.server 8000');
        console.warn('Then open: http://localhost:8000 / Puis ouvrez: http://localhost:8000');
        // Disable audio in file:// mode to avoid errors / Désactiver l'audio en mode file:// pour éviter les erreurs
        return;
    }
    
    // Load audio file directly / Charger le fichier audio directement
    if (audioConfig.file) {
        backgroundAudio.src = audioConfig.file;
        backgroundAudio.volume = 0; // Start at 0 for fade in / Commencer à 0 pour le fade in
        
        // Listen when audio is ready / Écouter quand l'audio est prêt
        backgroundAudio.addEventListener('canplaythrough', function() {
            console.log('Audio loaded and ready / Audio chargé et prêt');
        });
        
        // Handle loading errors / Gérer les erreurs de chargement
        backgroundAudio.addEventListener('error', function(e) {
            console.error('Audio loading error / Erreur de chargement audio');
            console.log('Check file exists at / Vérifiez que le fichier existe bien à:', audioConfig.file);
            console.log('Make sure to use HTTP server (not file://) / Assurez-vous d\'utiliser un serveur HTTP (pas file://)');
        });
        
        // Try to play audio (may fail due to browser policies) / Essayer de jouer l'audio (peut échouer à cause des politiques des navigateurs)
        const playPromise = backgroundAudio.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                // Fade in du son
                console.log('🎵 Audio lancé avec succès');
                fadeInAudio();
            }).catch(error => {
                console.log('ℹ️ Lecture audio automatique bloquée. Cliquez sur la page pour lancer l\'audio.');
                // Ajouter un gestionnaire de clic pour lancer l'audio
                setupAudioClickHandler();
            });
        }
    }
}

function setupAudioClickHandler() {
    // Lancer l'audio au premier clic/interaction
    const startAudio = function() {
        if (backgroundAudio && backgroundAudio.paused) {
            backgroundAudio.play().then(() => {
                fadeInAudio();
                console.log('Audio lancé après interaction utilisateur');
            }).catch(error => {
                console.error('Erreur lors de la lecture audio:', error);
            });
        }
        // Retirer les écouteurs après le premier clic
        document.removeEventListener('click', startAudio);
        document.removeEventListener('touchstart', startAudio);
        document.removeEventListener('keydown', startAudio);
    };
    
    document.addEventListener('click', startAudio, { once: true });
    document.addEventListener('touchstart', startAudio, { once: true });
    document.addEventListener('keydown', startAudio, { once: true });
}

function fadeInAudio() {
    if (!backgroundAudio) return;
    
    backgroundAudio.volume = 0;
    const targetVolume = audioConfig.volume;
    const steps = 20;
    const stepDuration = audioConfig.fadeInDuration / steps;
    const volumeStep = targetVolume / steps;
    let currentStep = 0;
    
    const fadeInterval = setInterval(() => {
        currentStep++;
        backgroundAudio.volume = Math.min(targetVolume, volumeStep * currentStep);
        
        if (currentStep >= steps) {
            clearInterval(fadeInterval);
            backgroundAudio.volume = targetVolume;
        }
    }, stepDuration);
}

function fadeOutAudio(duration = 1000) {
    if (!backgroundAudio) return;
    
    const steps = 20;
    const stepDuration = duration / steps;
    const volumeStep = backgroundAudio.volume / steps;
    let currentStep = 0;
    const initialVolume = backgroundAudio.volume;
    
    const fadeInterval = setInterval(() => {
        currentStep++;
        backgroundAudio.volume = Math.max(0, initialVolume - (volumeStep * currentStep));
        
        if (currentStep >= steps) {
            clearInterval(fadeInterval);
            backgroundAudio.volume = 0;
            backgroundAudio.pause();
        }
    }, stepDuration);
}

function initializeBackgroundImages() {
    const backgroundContainer = document.getElementById('backgroundImages');
    
    // If no images defined, do nothing / Si aucune image n'est définie, on ne fait rien
    if (backgroundImages.length === 0) {
        return;
    }
    
    // Create img elements for each image / Créer les éléments img pour chaque image
    backgroundImages.forEach((imageSrc, index) => {
        const img = document.createElement('img');
        img.src = imageSrc;
        img.className = 'background-image';
        img.alt = `Background ${index + 1}`;
        
        // Preload image / Précharger l'image
        img.onload = function() {
            if (index === 0) {
                // First background appears immediately without fade / Premier background apparaît immédiatement sans fondu
                img.style.opacity = '1';
                img.style.transition = 'none'; // No transition for first background / Pas de transition pour le premier background
                img.classList.add('active');
            }
        };
        
        // Also set first background immediately when added to DOM (before image loads) / Définir aussi le premier background immédiatement quand ajouté au DOM
        if (index === 0) {
            img.style.opacity = '1';
            img.style.transition = 'none';
            img.classList.add('active');
            
            // Launch first overlay immediately without fade (only once) / Lancer le premier overlay immédiatement sans fondu (une seule fois)
            if (overlayConfig.enabled && overlayImages.length > 0 && !overlayInitialized) {
                overlayInitialized = true;
                animateOverlayImage(true); // true = immediate spawn (no fade) / true = apparition immédiate (pas de fondu)
            }
        }
        
        // Handle loading errors / Gérer les erreurs de chargement
        img.onerror = function() {
            console.warn(`Failed to load image / Échec du chargement de l'image: ${imageSrc}`);
        };
        
        backgroundContainer.appendChild(img);
    });
    
    // Change image every 5 seconds - each background stays visible for 5 seconds / Changer l'image toutes les 5 secondes - chaque background reste visible 5 secondes
    // Loop: city-1 (5s) → city-2 (5s) → city-3 (5s) → city-4 (5s) → city-1 (5s)... (infinite) / Boucle infinie
    // Works with any number of images (city-5, city-6, etc. will be included in loop) / Fonctionne avec n'importe quel nombre d'images
    if (backgroundImages.length > 1) {
        imageInterval = setInterval(changeBackgroundImage, 5000); // 5 seconds per image / 5 secondes par image
    }
    
    // First overlay will be launched when first background loads (in onload callback above) / Le premier overlay sera lancé quand le premier background charge
}

function initializeOverlayImages() {
    if (!overlayConfig.enabled || overlayImages.length === 0) return;
    
    // Overlay images will be created when background image changes / Les images overlay seront créées quand le background change
}

function changeBackgroundImage() {
    if (backgroundImages.length <= 1) return;
    
    const images = document.querySelectorAll('.background-image');
    if (images.length === 0) return;
    
    // Remove active class from current image / Retirer la classe active de l'image actuelle
    const currentActive = document.querySelector('.background-image.active');
    if (currentActive) {
        // Fade out background / Fondu de sortie du background
        currentActive.classList.remove('active');
        currentActive.classList.add('fade-out');
        
        // Fade out current overlay at the EXACT same time as background / Fondu de sortie de l'overlay en même temps que le background
        fadeOutCurrentOverlay();
    }
    
    // Move to next image (loop: 0→1→2→3→0→1→2→3... infinite loop) / Passer à l'image suivante (boucle infinie)
    currentImageIndex = (currentImageIndex + 1) % images.length;
    const nextImage = images[currentImageIndex];
    
    // Add active class to new image and launch overlay AT THE SAME TIME (no delay) / Ajouter la classe active et lancer l'overlay EN MÊME TEMPS
    // Both start fading in simultaneously / Les deux commencent à apparaître simultanément
    if (currentActive) {
        currentActive.classList.remove('fade-out');
    }
    // Restore transition for subsequent backgrounds (first one already has no transition) / Restaurer la transition pour les backgrounds suivants
    nextImage.style.transition = 'opacity 1s ease-in-out';
    nextImage.classList.add('active');
    
    // Launch overlay image with fade in at the EXACT same time as background / Lancer l'overlay avec fondu en même temps que le background
    // false = normal fade in (not immediate spawn) / false = fondu normal (pas d'apparition immédiate)
    animateOverlayImage(false);
}

function fadeOutCurrentOverlay() {
    const container = document.getElementById('overlayImagesContainer');
    if (!container) return;
    
    // Get all active overlays (not already fading out) and fade them out with a 1 second fade / Récupérer tous les overlays actifs et les faire disparaître avec un fondu de 1 seconde
    const currentOverlays = container.querySelectorAll('.overlay-image.active:not(.fade-out)');
    currentOverlays.forEach(overlay => {
        // Check if this is the first, second, third, fourth, or fifth overlay (needs movement animation) / Vérifier si c'est le premier, deuxième, troisième, quatrième ou cinquième overlay
        const isFirstOverlay = overlay.classList.contains('first-overlay');
        const isSecondOverlay = overlay.classList.contains('second-overlay');
        const isThirdOverlay = overlay.classList.contains('third-overlay');
        const isFourthOverlay = overlay.classList.contains('fourth-overlay');
        const isFifthOverlay = overlay.classList.contains('fifth-overlay');
        
        if (isFirstOverlay) {
            // First overlay: fade out while movement continues / Premier overlay: fondu de sortie pendant que le mouvement continue
            // Combine both transitions: movement continues + fade out simultaneously (slower - 12 seconds) / Combiner les deux transitions: mouvement + fondu simultanément (12 secondes)
            overlay.style.transition = 'transform 12s linear, opacity 1s ease-in-out'; // Movement + fade together (half speed) / Mouvement + fondu ensemble (vitesse réduite)
            
            // Force reflow to ensure transition works / Forcer le reflow pour assurer le fonctionnement de la transition
            void overlay.offsetWidth;
            
            // Fade out - movement continues smoothly without interruption / Fondu de sortie - mouvement continue sans interruption
            overlay.classList.remove('active');
            overlay.classList.add('fade-out');
            
            // Force opacity to 0 AFTER reflow to trigger fade transition / Forcer l'opacité à 0 APRÈS le reflow pour déclencher la transition
            // Movement continues automatically - ensure transform is still applied / Le mouvement continue automatiquement - s'assurer que le transform est toujours appliqué
            setTimeout(() => {
                overlay.style.opacity = '0';
                // Ensure movement continues - if transform was reset, restore it / S'assurer que le mouvement continue - si le transform a été réinitialisé, le restaurer
                if (!overlay.style.transform || overlay.style.transform === 'none') {
                    overlay.style.transform = 'translateX(calc(-50% + 400px))';
                }
            }, 10);
        } else if (isSecondOverlay) {
            // Second overlay: fade out while movement continues / Deuxième overlay: fondu de sortie pendant que le mouvement continue
            // Combine both transitions: movement continues + fade out simultaneously / Combiner les deux transitions: mouvement + fondu simultanément
            overlay.style.transition = 'transform 6s linear, opacity 1s ease-in-out'; // Movement + fade together / Mouvement + fondu ensemble
            
            // Force reflow to ensure transition works / Forcer le reflow pour assurer le fonctionnement de la transition
            void overlay.offsetWidth;
            
            // Fade out - movement continues smoothly without interruption / Fondu de sortie - mouvement continue sans interruption
            overlay.classList.remove('active');
            overlay.classList.add('fade-out');
            
            // Force opacity to 0 AFTER reflow to trigger fade transition / Forcer l'opacité à 0 APRÈS le reflow pour déclencher la transition
            // Movement continues automatically - ensure transform is still applied / Le mouvement continue automatiquement - s'assurer que le transform est toujours appliqué
            setTimeout(() => {
                overlay.style.opacity = '0';
                // Ensure movement continues - if transform was reset, restore it / S'assurer que le mouvement continue - si le transform a été réinitialisé, le restaurer
                if (!overlay.style.transform || overlay.style.transform === 'none') {
                    overlay.style.transform = 'translateX(calc(-50% - 400px))';
                }
            }, 10);
        } else if (isThirdOverlay) {
            // Third overlay: fade out while movement continues / Troisième overlay: fondu de sortie pendant que le mouvement continue
            // Combine both transitions: movement continues + fade out simultaneously (slower - 12 seconds) / Combiner les deux transitions: mouvement + fondu simultanément (12 secondes)
            overlay.style.transition = 'transform 12s linear, opacity 1s ease-in-out'; // Movement + fade together (half speed) / Mouvement + fondu ensemble (vitesse réduite)
            
            // Force reflow to ensure transition works / Forcer le reflow pour assurer le fonctionnement de la transition
            void overlay.offsetWidth;
            
            // Fade out - movement continues smoothly without interruption / Fondu de sortie - mouvement continue sans interruption
            overlay.classList.remove('active');
            overlay.classList.add('fade-out');
            
            // Force opacity to 0 AFTER reflow to trigger fade transition / Forcer l'opacité à 0 APRÈS le reflow pour déclencher la transition
            // Movement continues automatically - ensure transform is still applied / Le mouvement continue automatiquement - s'assurer que le transform est toujours appliqué
            // Third overlay should end at +400px (from -200px start) / Le troisième overlay devrait se terminer à +400px (depuis -200px)
            setTimeout(() => {
                overlay.style.opacity = '0';
                // Ensure movement continues - if transform was reset, restore it / S'assurer que le mouvement continue - si le transform a été réinitialisé, le restaurer
                if (!overlay.style.transform || overlay.style.transform === 'none') {
                    overlay.style.transform = 'translateX(calc(-50% + 400px))';
                }
            }, 10);
        } else if (isFourthOverlay) {
            // Fourth overlay: fade out while movement continues / Quatrième overlay: fondu de sortie pendant que le mouvement continue
            // Combine both transitions: movement continues + fade out simultaneously / Combiner les deux transitions: mouvement + fondu simultanément
            overlay.style.transition = 'transform 6s linear, opacity 1s ease-in-out'; // Movement + fade together / Mouvement + fondu ensemble
            
            // Force reflow to ensure transition works / Forcer le reflow pour assurer le fonctionnement de la transition
            void overlay.offsetWidth;
            
            // Fade out - movement continues smoothly without interruption / Fondu de sortie - mouvement continue sans interruption
            overlay.classList.remove('active');
            overlay.classList.add('fade-out');
            
            // Force opacity to 0 AFTER reflow to trigger fade transition / Forcer l'opacité à 0 APRÈS le reflow pour déclencher la transition
            // Movement continues automatically - ensure transform is still applied / Le mouvement continue automatiquement - s'assurer que le transform est toujours appliqué
            // Fourth overlay should end at +400px (from -200px start) / Le quatrième overlay devrait se terminer à +400px (depuis -200px)
            setTimeout(() => {
                overlay.style.opacity = '0';
                // Ensure movement continues - if transform was reset, restore it / S'assurer que le mouvement continue - si le transform a été réinitialisé, le restaurer
                if (!overlay.style.transform || overlay.style.transform === 'none') {
                    overlay.style.transform = 'translateX(calc(-50% + 400px))';
                }
            }, 10);
        } else if (isFifthOverlay) {
            // Fifth overlay: fade out while movement continues / Cinquième overlay: fondu de sortie pendant que le mouvement continue
            // Combine both transitions: movement continues + fade out simultaneously (slower - 12 seconds) / Combiner les deux transitions: mouvement + fondu simultanément (12 secondes)
            overlay.style.transition = 'transform 12s linear, opacity 1s ease-in-out'; // Movement + fade together (half speed) / Mouvement + fondu ensemble (vitesse réduite)
            
            // Force reflow to ensure transition works / Forcer le reflow pour assurer le fonctionnement de la transition
            void overlay.offsetWidth;
            
            // Fade out - movement continues smoothly without interruption / Fondu de sortie - mouvement continue sans interruption
            overlay.classList.remove('active');
            overlay.classList.add('fade-out');
            
            // Force opacity to 0 AFTER reflow to trigger fade transition / Forcer l'opacité à 0 APRÈS le reflow pour déclencher la transition
            // Movement continues automatically - ensure transform is still applied / Le mouvement continue automatiquement - s'assurer que le transform est toujours appliqué
            // Fifth overlay should end at +400px (from -200px start) / Le cinquième overlay devrait se terminer à +400px (depuis -200px)
            setTimeout(() => {
                overlay.style.opacity = '0';
                // Ensure movement continues - if transform was reset, restore it / S'assurer que le mouvement continue - si le transform a été réinitialisé, le restaurer
                if (!overlay.style.transform || overlay.style.transform === 'none') {
                    overlay.style.transform = 'translateX(calc(-50% + 400px))';
                }
            }, 10);
        } else {
            // Other overlays: just fade out (1 second) / Autres overlays: juste fondu de sortie (1 seconde)
            overlay.style.transition = 'opacity 1s ease-in-out';
            
            // Force reflow to ensure transition works / Forcer le reflow pour assurer le fonctionnement de la transition
            void overlay.offsetWidth;
            
            // Fade out - remove active class and add fade-out / Fondu de sortie - retirer la classe active et ajouter fade-out
            overlay.classList.remove('active');
            overlay.classList.add('fade-out');
            
            // Force opacity to 0 AFTER reflow to trigger transition / Forcer l'opacité à 0 APRÈS le reflow pour déclencher la transition
            setTimeout(() => {
                overlay.style.opacity = '0';
            }, 10);
        }
        
        // Remove overlay after fade out completes (1 second) / Retirer l'overlay après la fin du fondu (1 seconde)
        setTimeout(() => {
            if (overlay.parentNode) {
                overlay.remove();
            }
        }, 1000);
    });
}

function animateOverlayImage(immediateSpawn = false) {
    if (!overlayConfig.enabled) {
        return;
    }
    
    if (overlayImages.length === 0) {
        return;
    }
    
    const container = document.getElementById('overlayImagesContainer');
    if (!container) {
        return;
    }
    
    // Don't remove existing overlays immediately - let them fade out first / Ne pas retirer les overlays existants immédiatement - les laisser disparaître d'abord
    // The fadeOutCurrentOverlay function will handle the fade out / La fonction fadeOutCurrentOverlay gérera le fondu de sortie
    // We'll only remove overlays that are already faded out / On ne retirera que les overlays déjà disparus
    const existingOverlays = container.querySelectorAll('.overlay-image:not(.fade-out)');
    existingOverlays.forEach(oldOverlay => {
        // Only remove overlays that are not currently fading out / Ne retirer que les overlays qui ne sont pas en train de disparaître
        if (!oldOverlay.classList.contains('fade-out')) {
            // Start fade out for this overlay / Commencer le fondu de sortie pour cet overlay
            oldOverlay.style.transition = 'opacity 1s ease-in-out';
            void oldOverlay.offsetWidth; // Force reflow / Forcer le reflow
            oldOverlay.classList.remove('active');
            oldOverlay.classList.add('fade-out');
            oldOverlay.style.opacity = '0';
            
            // Remove after fade out completes / Retirer après la fin du fondu
            setTimeout(() => {
                if (oldOverlay.parentNode) {
                    oldOverlay.remove();
                }
            }, 1000);
        }
    });
    
    // Use the same index as the current background image (loops with background) / Utiliser le même index que l'image de fond actuelle (boucle avec le background)
    // background 1 = overlay 1, background 2 = overlay 2, etc. / background 1 = overlay 1, background 2 = overlay 2, etc.
    // If more backgrounds than overlays, loop overlays too / Si plus de backgrounds que d'overlays, boucler les overlays aussi
    const overlayIndex = currentImageIndex % overlayImages.length;
    
    // Check overlay index for animations / Vérifier l'index de l'overlay pour les animations
    // Overlay 1 (index 0) - needs movement animation to the right / Overlay 1 (index 0) - nécessite une animation de mouvement vers la droite
    const isFirstOverlayIndex = overlayIndex === 0;
    // Check if this is the second overlay (index 1) - needs movement animation to the left / Vérifier si c'est le deuxième overlay (index 1) - nécessite une animation de mouvement vers la gauche
    const isSecondOverlay = overlayIndex === 1;
    // Check if this is the third overlay (index 2) - needs movement animation to the right from left / Vérifier si c'est le troisième overlay (index 2) - nécessite une animation de mouvement vers la droite depuis la gauche
    const isThirdOverlay = overlayIndex === 2;
    // Check if this is the fourth overlay (index 3) - needs movement animation to the right from left / Vérifier si c'est le quatrième overlay (index 3) - nécessite une animation de mouvement vers la droite depuis la gauche
    const isFourthOverlay = overlayIndex === 3;
    // Check if this is the fifth overlay (index 4) - needs movement animation to the right from left / Vérifier si c'est le cinquième overlay (index 4) - nécessite une animation de mouvement vers la droite depuis la gauche
    const isFifthOverlay = overlayIndex === 4;
    
    const overlaySrc = overlayImages[overlayIndex];
    
    // Create new overlay image element (only one at a time) / Créer un nouvel élément image overlay (un seul à la fois)
    const overlayImg = document.createElement('img');
    overlayImg.src = overlaySrc;
    overlayImg.className = 'overlay-image';
    overlayImg.alt = 'Overlay';
    
    // Determine size / Déterminer la taille
    if (overlayConfig.size === 'small') {
        overlayImg.style.maxWidth = '200px';
        overlayImg.style.maxHeight = '200px';
    } else if (overlayConfig.size === 'large') {
        overlayImg.style.maxWidth = '700px';
        overlayImg.style.maxHeight = '700px';
    } else if (typeof overlayConfig.size === 'object') {
        if (overlayConfig.size.width) overlayImg.style.width = overlayConfig.size.width;
        if (overlayConfig.size.height) overlayImg.style.height = overlayConfig.size.height;
    }
    
    // Position at bottom (very bottom of screen) / Positionner en bas (tout en bas de l'écran)
    overlayImg.style.bottom = '0px';
    overlayImg.style.top = 'auto';
    overlayImg.style.left = '50%';
    overlayImg.style.transform = 'translateX(-50%)'; // Center horizontally / Centrer horizontalement
    
    // Handle loading errors / Gérer les erreurs de chargement
    overlayImg.onerror = function() {
        console.error(`Failed to load overlay image / Échec du chargement de l'image overlay: ${overlaySrc}`);
        overlayImg.remove();
    };
    
    // Handle successful load / Gérer le chargement réussi
    overlayImg.onload = function() {
        console.log(`Overlay image loaded successfully / Image overlay chargée avec succès: ${overlaySrc}`);
    };
    
    // Add image to container / Ajouter l'image au conteneur
    container.appendChild(overlayImg);
    
    // If immediate spawn (first time only) OR if it's overlay 1 (index 0) - no fade, just appear and start moving / Si apparition immédiate OU si c'est l'overlay 1 (index 0) - pas de fondu, juste apparaître et commencer à bouger
    if (immediateSpawn || isFirstOverlayIndex) {
        overlayImg.style.opacity = '1';
        overlayImg.style.visibility = 'visible';
        overlayImg.classList.add('active');
        overlayImg.classList.add('first-overlay'); // Mark as first overlay for movement animation / Marquer comme premier overlay pour l'animation de mouvement
        
        // Start continuous movement animation immediately (move 400px to the right) / Commencer l'animation de mouvement continue immédiatement (déplacer 400px vers la droite)
        // Movement will continue until fade out completes (slower - 12 seconds) / Le mouvement continuera jusqu'à la fin du fondu de sortie (12 secondes)
        overlayImg.style.transition = 'transform 12s linear'; // Linear movement for constant speed (12 seconds to move 400px - half speed) / Mouvement linéaire à vitesse constante (12 secondes pour déplacer 400px - vitesse réduite)
        
        // Force reflow to ensure transition works / Forcer le reflow pour assurer le fonctionnement de la transition
        void overlayImg.offsetWidth;
        
        // Start moving to the right (400px) - constant movement that continues through fade / Commencer à bouger vers la droite (400px) - mouvement constant qui continue pendant le fondu
        setTimeout(() => {
            overlayImg.style.transform = 'translateX(calc(-50% + 400px))'; // Move 400px to the right over 12 seconds / Déplacer 400px vers la droite sur 12 secondes
        }, 10);
    } else if (isSecondOverlay) {
        // Second overlay: fade in and start moving to the left immediately / Deuxième overlay: fondu d'entrée et commencer à bouger vers la gauche immédiatement
        overlayImg.style.opacity = '0';
        overlayImg.style.visibility = 'visible';
        overlayImg.style.transition = 'opacity 1s ease-in-out, transform 6s linear'; // Fade in + movement to left / Fondu d'entrée + mouvement vers la gauche
        
        // Force reflow to ensure transition works / Forcer le reflow pour assurer le fonctionnement de la transition
        void overlayImg.offsetWidth;
        
        // Fade in and start moving to the left (400px) - constant movement / Fondu d'entrée et commencer à bouger vers la gauche (400px) - mouvement constant
        overlayImg.classList.add('active');
        overlayImg.classList.add('second-overlay'); // Mark as second overlay for movement animation / Marquer comme deuxième overlay pour l'animation de mouvement
        overlayImg.style.opacity = '1'; // Force opacity to 1 for fade in / Forcer l'opacité à 1 pour le fondu d'entrée
        
        // Start moving to the left (400px) - constant movement that continues through fade / Commencer à bouger vers la gauche (400px) - mouvement constant qui continue pendant le fondu
        setTimeout(() => {
            overlayImg.style.transform = 'translateX(calc(-50% - 400px))'; // Move 400px to the left over 6 seconds / Déplacer 400px vers la gauche sur 6 secondes
        }, 10);
    } else if (isThirdOverlay) {
        // Third overlay: fade in and start moving to the right immediately / Troisième overlay: fondu d'entrée et commencer à bouger vers la droite immédiatement
        // Start position: more to the left (start from -200px left of center) / Position de départ: plus à gauche (commencer à -200px à gauche du centre)
        overlayImg.style.opacity = '0';
        overlayImg.style.visibility = 'visible';
        overlayImg.style.transition = 'opacity 1s ease-in-out, transform 12s linear'; // Fade in + movement to right (half speed) / Fondu d'entrée + mouvement vers la droite (vitesse réduite)
        
        // Force reflow to ensure transition works / Forcer le reflow pour assurer le fonctionnement de la transition
        void overlayImg.offsetWidth;
        
        // Fade in and start moving to the right (400px) - constant movement / Fondu d'entrée et commencer à bouger vers la droite (400px) - mouvement constant
        overlayImg.classList.add('active');
        overlayImg.classList.add('third-overlay'); // Mark as third overlay for movement animation / Marquer comme troisième overlay pour l'animation de mouvement
        overlayImg.style.opacity = '1'; // Force opacity to 1 for fade in / Forcer l'opacité à 1 pour le fondu d'entrée
        
        // Start from more to the left (-200px from center), then move to the right (+400px from center) / Commencer plus à gauche (-200px du centre), puis bouger vers la droite (+400px du centre)
        // Total movement: from -200px to +400px = 600px movement / Mouvement total: de -200px à +400px = 600px
        overlayImg.style.transform = 'translateX(calc(-50% - 200px))'; // Start 200px to the left of center / Commencer 200px à gauche du centre
        
        // Start moving to the right (600px total movement) - constant movement that continues through fade (slower - 12 seconds) / Commencer à bouger vers la droite (600px total) - mouvement constant qui continue pendant le fondu (12 secondes)
        setTimeout(() => {
            overlayImg.style.transform = 'translateX(calc(-50% + 400px))'; // Move to 400px to the right over 12 seconds (half speed) / Déplacer à 400px vers la droite sur 12 secondes (vitesse réduite)
        }, 10);
    } else if (isFourthOverlay) {
        // Fourth overlay: fade in and start moving to the right immediately / Quatrième overlay: fondu d'entrée et commencer à bouger vers la droite immédiatement
        // Start position: more to the left (start from -200px left of center) / Position de départ: plus à gauche (commencer à -200px à gauche du centre)
        overlayImg.style.opacity = '0';
        overlayImg.style.visibility = 'visible';
        overlayImg.style.transition = 'opacity 1s ease-in-out, transform 6s linear'; // Fade in + movement to right / Fondu d'entrée + mouvement vers la droite
        
        // Force reflow to ensure transition works / Forcer le reflow pour assurer le fonctionnement de la transition
        void overlayImg.offsetWidth;
        
        // Fade in and start moving to the right (400px) - constant movement / Fondu d'entrée et commencer à bouger vers la droite (400px) - mouvement constant
        overlayImg.classList.add('active');
        overlayImg.classList.add('fourth-overlay'); // Mark as fourth overlay for movement animation / Marquer comme quatrième overlay pour l'animation de mouvement
        overlayImg.style.opacity = '1'; // Force opacity to 1 for fade in / Forcer l'opacité à 1 pour le fondu d'entrée
        
        // Start from more to the left (-200px from center), then move to the right (+400px from center) / Commencer plus à gauche (-200px du centre), puis bouger vers la droite (+400px du centre)
        // Total movement: from -200px to +400px = 600px movement / Mouvement total: de -200px à +400px = 600px
        overlayImg.style.transform = 'translateX(calc(-50% - 200px))'; // Start 200px to the left of center / Commencer 200px à gauche du centre
        
        // Start moving to the right (600px total movement) - constant movement that continues through fade / Commencer à bouger vers la droite (600px total) - mouvement constant qui continue pendant le fondu
        setTimeout(() => {
            overlayImg.style.transform = 'translateX(calc(-50% + 400px))'; // Move to 400px to the right over 6 seconds / Déplacer à 400px vers la droite sur 6 secondes
        }, 10);
    } else if (isFifthOverlay) {
        // Fifth overlay: fade in and start moving to the right immediately / Cinquième overlay: fondu d'entrée et commencer à bouger vers la droite immédiatement
        // Start position: more to the left (start from -200px left of center) / Position de départ: plus à gauche (commencer à -200px à gauche du centre)
        overlayImg.style.opacity = '0';
        overlayImg.style.visibility = 'visible';
        overlayImg.style.transition = 'opacity 1s ease-in-out, transform 12s linear'; // Fade in + movement to right (half speed like overlay 3) / Fondu d'entrée + mouvement vers la droite (vitesse réduite comme overlay 3)
        
        // Force reflow to ensure transition works / Forcer le reflow pour assurer le fonctionnement de la transition
        void overlayImg.offsetWidth;
        
        // Fade in and start moving to the right (400px) - constant movement / Fondu d'entrée et commencer à bouger vers la droite (400px) - mouvement constant
        overlayImg.classList.add('active');
        overlayImg.classList.add('fifth-overlay'); // Mark as fifth overlay for movement animation / Marquer comme cinquième overlay pour l'animation de mouvement
        overlayImg.style.opacity = '1'; // Force opacity to 1 for fade in / Forcer l'opacité à 1 pour le fondu d'entrée
        
        // Start from more to the left (-200px from center), then move to the right (+400px from center) / Commencer plus à gauche (-200px du centre), puis bouger vers la droite (+400px du centre)
        // Total movement: from -200px to +400px = 600px movement / Mouvement total: de -200px à +400px = 600px
        overlayImg.style.transform = 'translateX(calc(-50% - 200px))'; // Start 200px to the left of center / Commencer 200px à gauche du centre
        
        // Start moving to the right (600px total movement) - constant movement that continues through fade (slower - 12 seconds) / Commencer à bouger vers la droite (600px total) - mouvement constant qui continue pendant le fondu (12 secondes)
        setTimeout(() => {
            overlayImg.style.transform = 'translateX(calc(-50% + 400px))'; // Move to 400px to the right over 12 seconds (half speed) / Déplacer à 400px vers la droite sur 12 secondes (vitesse réduite)
        }, 10);
    } else {
        // For subsequent overlays: fade in with same timing as background (1 second) / Pour les overlays suivants: fondu d'entrée avec le même timing que le background (1 seconde)
        overlayImg.style.opacity = '0';
        overlayImg.style.visibility = 'visible';
        overlayImg.style.transition = 'opacity 1s ease-in-out'; // Same fade as background (1s) / Même fondu que le background (1s)
        
        // Force reflow to ensure transition works / Forcer le reflow pour assurer le fonctionnement de la transition
        void overlayImg.offsetWidth;
        
        // Fade in at the EXACT same time as background (no delay) / Fondu d'entrée EXACTEMENT en même temps que le background (pas de délai)
        overlayImg.classList.add('active');
        overlayImg.style.opacity = '1'; // Force opacity to 1 for fade in / Forcer l'opacité à 1 pour le fondu d'entrée
    }
}

function updateTip() {
    const tipsText = document.getElementById('tipsText');
    const t = translations[currentLanguage];
    const tips = t.tips;
    
    // Fade out
    tipsText.style.opacity = '0';
    
    setTimeout(() => {
        // Change text
        currentTipIndex = (currentTipIndex + 1) % tips.length;
        tipsText.textContent = tips[currentTipIndex];
        
        // Fade in
        tipsText.style.opacity = '1';
    }, 500);
}

function simulateLoading() {
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    // Loading simulation with variable speeds (slowed down to see images)
    progressInterval = setInterval(() => {
        if (progress < 100) {
            // Variable speed to make loading more realistic and slower
            let increment;
            
            if (progress < 20) {
                increment = Math.random() * 0.8 + 0.3; // Slower at start
            } else if (progress < 50) {
                increment = Math.random() * 0.6 + 0.2; // Slow in middle
            } else if (progress < 80) {
                increment = Math.random() * 0.5 + 0.15; // Very slow
            } else if (progress < 95) {
                increment = Math.random() * 0.4 + 0.1; // Extremely slow near end
            } else {
                increment = Math.random() * 0.2 + 0.05; // Very very slow at end
            }
            
            progress = Math.min(100, progress + increment);
            
            progressFill.style.width = progress + '%';
            progressText.textContent = Math.floor(progress) + '%';
            
            // Backgrounds change automatically via imageInterval (every 7 seconds)
            // No forced changes - let the interval handle all background transitions
            // Infinite loop: city-1 → city-2 → city-3 → city-4 → city-1 → city-2...
            // Works with any number of images (city-5, city-6, etc. will be included)
        } else {
            // Loading complete - but continue looping backgrounds infinitely
            clearInterval(progressInterval);
            clearInterval(tipsInterval);
            // Keep imageInterval running to continue background loop (city 1 → 2 → 3 → 4 → 1 → 2...)
            // imageInterval continues running for infinite loop
            
            // End animation
            setTimeout(() => {
                progressText.textContent = '100%';
                progressText.style.color = '#00ff00';
                
                // Optional: redirect or show message
                setTimeout(() => {
                    // Uncomment the following line if you want to redirect after loading
                    // window.location.href = 'your-page.html';
                    
                    // Optional: Fade out audio before redirect
                    // fadeOutAudio(2000);
                    
                    // Or show a message
                    console.log('Loading complete!');
                }, 1000);
            }, 500);
        }
    }, 50); // Update every 50ms
}

// Function to start loading manually (useful for integrations)
function startLoading() {
    progress = 0;
    document.getElementById('progressFill').style.width = '0%';
    document.getElementById('progressText').textContent = '0%';
    document.getElementById('progressText').style.color = '#ff8c00';
    
    // Restart audio if needed
    if (backgroundAudio && audioConfig.enabled) {
        backgroundAudio.currentTime = 0;
        if (backgroundAudio.paused) {
            backgroundAudio.play().then(() => {
                fadeInAudio();
            }).catch(() => {
                setupAudioClickHandler();
            });
        }
    }
    
    simulateLoading();
}

// Function to set loading percentage manually
function setProgress(percentage) {
    progress = Math.max(0, Math.min(100, percentage));
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = Math.floor(progress) + '%';
    
    if (progress >= 100) {
        clearInterval(progressInterval);
        clearInterval(tipsInterval);
        setTimeout(() => {
            document.getElementById('progressText').style.color = '#00ff00';
        }, 500);
    }
}

// Function to add custom tips
function addCustomTip(tip) {
    const t = translations[currentLanguage];
    t.tips.push(tip);
}

// Function to add background images
function addBackgroundImage(imageSrc) {
    backgroundImages.push(imageSrc);
    
    // If it's the first image, initialize it
    if (backgroundImages.length === 1) {
        initializeBackgroundImages();
    } else {
        // Otherwise, add image to container
        const backgroundContainer = document.getElementById('backgroundImages');
        const img = document.createElement('img');
        img.src = imageSrc;
        img.className = 'background-image';
        img.alt = `Background ${backgroundImages.length}`;
        
        img.onload = function() {
            // If it's the first active image, make it visible
            if (backgroundImages.length === 1) {
                img.classList.add('active');
            }
        };
        
        img.onerror = function() {
            console.warn(`Failed to load image: ${imageSrc}`);
        };
        
        backgroundContainer.appendChild(img);
    }
}

// Function to control audio
function setAudioVolume(volume) {
    if (backgroundAudio) {
        backgroundAudio.volume = Math.max(0, Math.min(1, volume));
        audioConfig.volume = backgroundAudio.volume;
    }
}

function playAudio() {
    if (backgroundAudio) {
        backgroundAudio.play().catch(error => {
            console.log('Unable to play audio:', error);
        });
    }
}

function pauseAudio() {
    if (backgroundAudio) {
        backgroundAudio.pause();
    }
}

function stopAudio() {
    if (backgroundAudio) {
        fadeOutAudio(1000);
    }
}

// Function to set server name
function setServerName(name) {
    serverConfig.name = name;
    const serverNameEl = document.getElementById('serverName');
    if (serverNameEl) {
        serverNameEl.textContent = name;
    }
}

// Function to set server logo
function setServerLogo(logoPath) {
    serverConfig.logo = logoPath;
    const serverLogoEl = document.getElementById('serverLogo');
    const serverLogoContainer = document.getElementById('serverLogoContainer');
    
    if (serverLogoEl && logoPath) {
        serverLogoEl.src = logoPath;
        if (serverLogoContainer) {
            serverLogoContainer.style.display = 'block';
        }
        serverLogoEl.onerror = function() {
            if (serverLogoContainer) {
                serverLogoContainer.style.display = 'none';
            }
        };
    } else if (serverLogoContainer) {
        serverLogoContainer.style.display = 'none';
    }
}

// Export functions for external use
window.loadingScreen = {
    start: startLoading,
    setProgress: setProgress,
    addTip: addCustomTip,
    addBackgroundImage: addBackgroundImage,
    // Audio controls
    setAudioVolume: setAudioVolume,
    playAudio: playAudio,
    pauseAudio: pauseAudio,
    stopAudio: stopAudio,
    // Language controls
    setLanguage: setLanguage,
    getLanguage: () => currentLanguage,
    // Server configuration
    setServerName: setServerName,
    setServerLogo: setServerLogo
};

