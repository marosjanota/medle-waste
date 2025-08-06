// Waste Collection Schedule App for Medlešice
class WasteScheduleApp {
    constructor() {
        this.wasteData = [];
        this.init();
    }

    async init() {
        try {
            await this.loadWasteData();
            this.updateDisplay();
            this.setLastUpdated();
        } catch (error) {
            console.error('Error initializing app:', error);
            this.showError('Nepodařilo se načíst data o svozu odpadu.');
        }
    }

    async loadWasteData() {
        try {
            const response = await fetch('waste-schedule.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            this.wasteData = await response.json();
        } catch (error) {
            console.error('Error loading waste data:', error);
            throw error;
        }
    }

    getCurrentWeekNumber() {
        const now = new Date();
        const start = new Date(now.getFullYear(), 0, 1);
        const diff = now - start;
        const oneWeek = 1000 * 60 * 60 * 24 * 7;
        return Math.ceil(diff / oneWeek);
    }

    getWeekDates(date) {
        const d = new Date(date);
        const day = d.getDay();
        const diff = d.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is sunday
        const monday = new Date(d.setDate(diff));
        const sunday = new Date(monday);
        sunday.setDate(monday.getDate() + 6);
        
        // Set times to start/end of day to avoid timezone issues
        monday.setHours(0, 0, 0, 0);
        sunday.setHours(23, 59, 59, 999);
        
        return { monday, sunday };
    }

    getCurrentWeekCollections() {
        const now = new Date();
        const { monday, sunday } = this.getWeekDates(now);
        
        return this.wasteData.filter(item => {
            const itemDate = new Date(item.date + 'T00:00:00');
            return itemDate >= monday && itemDate <= sunday;
        }).sort((a, b) => new Date(a.date) - new Date(b.date));
    }

    getNextCollections(count = 3) {
        const now = new Date();
        const { sunday } = this.getWeekDates(now);
        const nextWeekStart = new Date(sunday);
        nextWeekStart.setDate(sunday.getDate() + 1);
        nextWeekStart.setHours(0, 0, 0, 0);
        
        return this.wasteData.filter(item => {
            const itemDate = new Date(item.date + 'T00:00:00');
            return itemDate >= nextWeekStart;
        }).sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, count);
    }

    formatDate(dateString) {
        const date = new Date(dateString + 'T00:00:00');
        const days = ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota'];
        const months = [
            'ledna', 'února', 'března', 'dubna', 'května', 'června',
            'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'
        ];
        
        const dayName = days[date.getDay()];
        const day = date.getDate();
        const month = months[date.getMonth()];
        
        return `${dayName} ${day}. ${month}`;
    }

    getWasteTypeInfo(type, streams = []) {
        const streamInfo = {
            'bio': { name: 'Bio odpad', color: 'text-green-600', icon: 'fas fa-leaf' },
            'plastics': { name: 'Plasty', color: 'text-yellow-600', icon: 'fas fa-recycle' },
            'paper': { name: 'Papír', color: 'text-blue-600', icon: 'fas fa-newspaper' }
        };

        const types = {
            'mixed': {
                name: 'Směsný odpad',
                icon: 'fas fa-trash',
                description: 'Černá popelnice'
            },
            'sorted': {
                name: 'Tříděný odpad',
                icon: 'fas fa-recycle',
                description: this.formatStreamsDescription(streams, streamInfo)
            }
        };
        return types[type] || { name: type, icon: 'fas fa-trash', description: '' };
    }

    formatStreamsDescription(streams, streamInfo) {
        if (!streams || streams.length === 0) return 'Žluté kontejnery';
        
        const descriptions = streams.map(stream => {
            const info = streamInfo[stream];
            return info ? info.name : stream;
        });
        
        return descriptions.join(' + ');
    }

    getStreamIcons(streams) {
        const streamInfo = {
            'bio': { name: 'Bio odpad', color: 'text-green-600', icon: 'fas fa-leaf' },
            'plastics': { name: 'Plasty', color: 'text-yellow-600', icon: 'fas fa-recycle' },
            'paper': { name: 'Papír', color: 'text-blue-600', icon: 'fas fa-newspaper' }
        };

        if (!streams || streams.length === 0) return [];
        
        return streams.map(stream => {
            const info = streamInfo[stream];
            return info ? { ...info, stream } : { name: stream, color: 'text-gray-600', icon: 'fas fa-trash', stream };
        });
    }

    createCollectionCard(item, showDate = true) {
        const wasteInfo = this.getWasteTypeInfo(item.type, item.streams);
        const streamIcons = this.getStreamIcons(item.streams);
        const isToday = new Date(item.date + 'T00:00:00').toDateString() === new Date().toDateString();
        
        return `
            <div class="collection-card ${item.type} p-4 rounded-lg ${isToday ? 'pulse-animation' : ''}">
                <div class="flex items-center justify-between">
                    <div class="flex items-center flex-1">
                        <i class="${wasteInfo.icon} collection-icon ${item.type} text-xl mr-3"></i>
                        <div class="flex-1">
                            <h4 class="font-semibold text-gray-800">${wasteInfo.name}</h4>
                            <p class="text-sm text-gray-600">${wasteInfo.description}</p>
                            ${streamIcons.length > 0 ? `
                                <div class="flex items-center mt-1 space-x-2">
                                    ${streamIcons.map(stream => `
                                        <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100">
                                            <i class="${stream.icon} ${stream.color} mr-1"></i>
                                            ${stream.name}
                                        </span>
                                    `).join('')}
                                </div>
                            ` : ''}
                        </div>
                    </div>
                    ${showDate ? `
                        <div class="text-right ml-4">
                            <div class="text-sm font-medium text-gray-700">
                                ${this.formatDate(item.date)}
                            </div>
                            ${isToday ? '<div class="text-xs text-orange-600 font-bold">DNES!</div>' : ''}
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    updateDisplay() {
        // Update week number and date
        const weekNumber = this.getCurrentWeekNumber();
        const now = new Date();
        const currentDate = now.toLocaleDateString('cs-CZ', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });

        document.getElementById('week-number').textContent = weekNumber;
        document.getElementById('current-date').textContent = currentDate;

        // Get current week collections
        const currentCollections = this.getCurrentWeekCollections();
        const currentCollectionsContainer = document.getElementById('current-collections');
        const noCollectionsMessage = document.getElementById('no-collections');

        if (currentCollections.length === 0) {
            currentCollectionsContainer.innerHTML = '';
            noCollectionsMessage.classList.remove('hidden');
        } else {
            noCollectionsMessage.classList.add('hidden');
            currentCollectionsContainer.innerHTML = currentCollections
                .map(item => this.createCollectionCard(item, true))
                .join('');
        }

        // Get next collections
        const nextCollections = this.getNextCollections();
        const nextCollectionsContainer = document.getElementById('next-collections');

        if (nextCollections.length === 0) {
            nextCollectionsContainer.innerHTML = '<p class="text-gray-500 text-center">Žádné další svozy nenalezeny</p>';
        } else {
            nextCollectionsContainer.innerHTML = nextCollections
                .map(item => {
                    const wasteInfo = this.getWasteTypeInfo(item.type, item.streams);
                    const streamIcons = this.getStreamIcons(item.streams);
                    return `
                        <div class="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                            <div class="flex items-center flex-1">
                                <i class="${wasteInfo.icon} collection-icon ${item.type} mr-2"></i>
                                <div class="flex-1">
                                    <span class="text-sm">${wasteInfo.name}</span>
                                    ${streamIcons.length > 0 ? `
                                        <div class="flex items-center mt-1 space-x-1">
                                            ${streamIcons.map(stream => `
                                                <span class="inline-flex items-center text-xs ${stream.color}">
                                                    <i class="${stream.icon} mr-1"></i>
                                                    ${stream.name}
                                                </span>
                                            `).join('<span class="text-gray-400 mx-1">+</span>')}
                                        </div>
                                    ` : ''}
                                </div>
                            </div>
                            <span class="text-sm text-gray-600 ml-4">${this.formatDate(item.date)}</span>
                        </div>
                    `;
                })
                .join('');
        }
    }

    setLastUpdated() {
        const now = new Date();
        const lastUpdated = now.toLocaleDateString('cs-CZ', {
            day: 'numeric',
            month: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        document.getElementById('last-updated').textContent = lastUpdated;
    }

    showError(message) {
        const container = document.querySelector('.container');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4';
        errorDiv.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-exclamation-triangle mr-2"></i>
                <span>${message}</span>
            </div>
        `;
        container.insertBefore(errorDiv, container.firstChild);
    }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WasteScheduleApp();
});