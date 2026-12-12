const town = document.querySelector('.town-stage');
const townWorld = town ? town.querySelector('.town-world') : null;
const avatar = document.querySelector('#town-avatar');
const avatarImage = avatar ? avatar.querySelector('.character-art') : null;
const townStatus = document.querySelector('#town-status');

if (town && townWorld && avatar && avatarImage) {
    let isWalking = false;

    townWorld.addEventListener('click', (event) => {
        const building = event.target.closest('[data-destination]');

        if (!building || event.defaultPrevented || event.button !== 0 ||
            event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
            (building.target && building.target !== '_self')) {
            return;
        }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        event.preventDefault();

        if (isWalking) {
            return;
        }

        const stageBounds = townWorld.getBoundingClientRect();
        const buildingBounds = building.getBoundingClientRect();
        const left = buildingBounds.left + buildingBounds.width / 2 - stageBounds.left;
        const currentLeft = avatar.getBoundingClientRect().left +
            avatar.getBoundingClientRect().width / 2 - stageBounds.left;
        const top = Math.max(
            avatar.offsetHeight,
            Math.min(
                stageBounds.height - avatar.offsetHeight * .12,
                buildingBounds.bottom - stageBounds.top - avatar.offsetHeight * .12
            )
        );

        isWalking = true;
        building.setAttribute('aria-disabled', 'true');
        if (townStatus) {
            townStatus.textContent = `Moving to ${building.dataset.destination}.`;
        }

        requestAnimationFrame(() => {
            avatar.style.left = `${left}px`;
            avatar.style.top = `${top}px`;
        });

        window.setTimeout(() => {
            if (townStatus) {
                townStatus.textContent = `Arrived at ${building.dataset.destination}. Opening the page.`;
            }
            window.setTimeout(() => {
                window.location.href = building.href;
            }, 420);
        }, 920);
    });
}

document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-lightbox]');

    if (!trigger) {
        return;
    }

    const image = trigger.querySelector('img') || trigger;
    const source = trigger.dataset.full || image.currentSrc || image.src;
    const alt = trigger.dataset.alt || image.alt || '';
    const caption = trigger.dataset.caption || alt;
    let lightbox = document.querySelector('.gallery-lightbox');

    if (!lightbox) {
        lightbox = document.createElement('dialog');
        lightbox.className = 'gallery-lightbox';

        const closeButton = document.createElement('button');
        closeButton.className = 'lightbox-close';
        closeButton.type = 'button';
        closeButton.setAttribute('aria-label', 'Close image');
        closeButton.textContent = '×';
        closeButton.addEventListener('click', () => lightbox.close());

        const largeImage = document.createElement('img');
        largeImage.className = 'lightbox-image';

        const captionText = document.createElement('p');
        captionText.className = 'lightbox-caption';

        lightbox.append(closeButton, largeImage, captionText);
        lightbox.addEventListener('click', (dialogEvent) => {
            if (dialogEvent.target === lightbox) {
                lightbox.close();
            }
        });
        document.body.append(lightbox);
    }

    const largeImage = lightbox.querySelector('.lightbox-image');
    const captionText = lightbox.querySelector('.lightbox-caption');
    largeImage.src = source;
    largeImage.alt = alt;
    captionText.textContent = caption;

    if (typeof lightbox.showModal === 'function') {
        lightbox.showModal();
    }
});