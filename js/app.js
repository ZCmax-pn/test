// Глобальные данные
let devices = [
    { id: 1, name: 'Датчик-1', firmware_version: 'v1.2', status: 'on' },
    { id: 2, name: 'Контроллер-A', firmware_version: 'v2.0', status: 'off' },
    { id: 3, name: 'Монитор-B', firmware_version: 'v1.5', status: 'on' }
];

let batteries = [
    { id: 1, name: 'АКБ-001', voltage: 12.0, capacity: 85, lifespan: 3 },
    { id: 2, name: 'АКБ-002', voltage: 24.0, capacity: 45, lifespan: 2 },
    { id: 3, name: 'АКБ-003', voltage: 12.0, capacity: 90, lifespan: 4 },
    { id: 4, name: 'АКБ-004', voltage: 48.0, capacity: 25, lifespan: 1 }
];

let connections = [
    { id: 1, device_id: 1, battery_id: 1 },
    { id: 2, device_id: 1, battery_id: 2 },
    { id: 3, device_id: 3, battery_id: 3 }
];

// Имитация задержки сети
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// API для устройств
const deviceAPI = {
    async getAll() {
        await delay(100);
        return [...devices];
    },
    
    async get(id) {
        await delay(100);
        return devices.find(device => device.id === id);
    },
    
    async create(data) {
        await delay(100);
        const newDevice = {
            id: devices.length > 0 ? Math.max(...devices.map(d => d.id)) + 1 : 1,
            ...data
        };
        devices.push(newDevice);
        return newDevice;
    },
    
    async update(id, data) {
        await delay(100);
        const index = devices.findIndex(device => device.id === id);
        if (index !== -1) {
            devices[index] = { ...devices[index], ...data };
            return devices[index];
        }
        return null;
    },
    
    async delete(id) {
        await delay(100);
        const index = devices.findIndex(device => device.id === id);
        if (index !== -1) {
            connections = connections.filter(conn => conn.device_id !== id);
            devices.splice(index, 1);
            return true;
        }
        return false;
    }
};

// API для аккумуляторов
const batteryAPI = {
    async getAll() {
        await delay(100);
        return [...batteries];
    },
    
    async get(id) {
        await delay(100);
        return batteries.find(battery => battery.id === id);
    },
    
    async create(data) {
        await delay(100);
        const newBattery = {
            id: batteries.length > 0 ? Math.max(...batteries.map(b => b.id)) + 1 : 1,
            ...data,
            voltage: parseFloat(data.voltage),
            capacity: parseInt(data.capacity),
            lifespan: parseInt(data.lifespan)
        };
        batteries.push(newBattery);
        return newBattery;
    },
    
    async update(id, data) {
        await delay(100);
        const index = batteries.findIndex(battery => battery.id === id);
        if (index !== -1) {
            batteries[index] = { 
                ...batteries[index], 
                ...data,
                voltage: parseFloat(data.voltage),
                capacity: parseInt(data.capacity),
                lifespan: parseInt(data.lifespan)
            };
            return batteries[index];
        }
        return null;
    },
    
    async delete(id) {
        await delay(100);
        const index = batteries.findIndex(battery => battery.id === id);
        if (index !== -1) {
            connections = connections.filter(conn => conn.battery_id !== id);
            batteries.splice(index, 1);
            return true;
        }
        return false;
    }
};

// API для подключений
const connectionAPI = {
    async getAll() {
        await delay(100);
        return [...connections];
    },
    
    async create(deviceId, batteryId) {
        await delay(100);
        
        const deviceConnections = connections.filter(conn => conn.device_id === deviceId);
        if (deviceConnections.length >= 5) {
            throw new Error('К устройству нельзя подключить более 5 АКБ');
        }
        
        const existingConnection = connections.find(conn => 
            conn.device_id === deviceId && conn.battery_id === batteryId
        );
        
        if (existingConnection) {
            throw new Error('Этот АКБ уже подключен к устройству');
        }
        
        const newConnection = {
            id: connections.length > 0 ? Math.max(...connections.map(c => c.id)) + 1 : 1,
            device_id: deviceId,
            battery_id: batteryId
        };
        
        connections.push(newConnection);
        return newConnection;
    },
    
    async delete(connectionId) {
        await delay(100);
        const index = connections.findIndex(conn => conn.id === connectionId);
        if (index !== -1) {
            connections.splice(index, 1);
            return true;
        }
        return false;
    }
};

// Функции для рендеринга
function renderDeviceList(devices, app) {
    const container = document.getElementById('deviceList');
    
    if (devices.length === 0) {
        container.innerHTML = '<div class="card"><p style="text-align: center; color: var(--text-muted);">Устройства не найдены</p></div>';
        return;
    }
    
    container.innerHTML = devices.map(device => {
        const deviceConnections = connections.filter(conn => conn.device_id === device.id);
        const connectedBatteries = deviceConnections.map(conn => 
            batteries.find(battery => battery.id === conn.battery_id)
        ).filter(battery => battery);
        
        return `
        <div class="card">
            <h3>${device.name}</h3>
            <p>Прошивка: ${device.firmware_version}</p>
            <p>Состояние: <span class="status-${device.status}">${device.status === 'on' ? 'Вкл' : 'Выкл'}</span></p>
            <p>Подключено АКБ: ${connectedBatteries.length}/5</p>
            ${connectedBatteries.length > 0 ? `
                <div class="connected-batteries">
                    <strong>Подключенные АКБ:</strong>
                    <ul>
                        ${connectedBatteries.map(battery => `
                            <li>${battery.name} (${battery.voltage}V) 
                                <span class="capacity-${battery.capacity < 30 ? 'low' : battery.capacity < 70 ? 'medium' : 'high'}">
                                    ${battery.capacity}%
                                </span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            ` : ''}
            <div class="card-actions">
                <button class="btn-primary edit-device" data-id="${device.id}">Редактировать</button>
                <button class="btn-danger delete-device" data-id="${device.id}">Удалить</button>
            </div>
        </div>
        `;
    }).join('');
    
    container.querySelectorAll('.edit-device').forEach(button => {
        button.addEventListener('click', (e) => {
            const deviceId = parseInt(e.target.getAttribute('data-id'));
            openDeviceModal(deviceId, app);
        });
    });
    
    container.querySelectorAll('.delete-device').forEach(button => {
        button.addEventListener('click', async (e) => {
            const deviceId = parseInt(e.target.getAttribute('data-id'));
            if (confirm('Вы уверены, что хотите удалить это устройство? Все подключения будут удалены.')) {
                await deviceAPI.delete(deviceId);
                app.refreshData();
            }
        });
    });
}

function renderBatteryList(batteries, app) {
    const container = document.getElementById('batteryList');
    
    if (batteries.length === 0) {
        container.innerHTML = '<div class="card"><p style="text-align: center; color: var(--text-muted);">Аккумуляторы не найдены</p></div>';
        return;
    }
    
    container.innerHTML = batteries.map(battery => {
        const batteryConnections = connections.filter(conn => conn.battery_id === battery.id);
        const connectedDevices = batteryConnections.map(conn => 
            devices.find(device => device.id === conn.device_id)
        ).filter(device => device);
        
        let capacityClass = 'capacity-high';
        if (battery.capacity < 30) capacityClass = 'capacity-low';
        else if (battery.capacity < 70) capacityClass = 'capacity-medium';
        
        return `
        <div class="card">
            <h3>${battery.name}</h3>
            <p>Напряжение: ${battery.voltage} В</p>
            <p>Емкость: <span class="${capacityClass}">${battery.capacity}%</span></p>
            <div class="battery-level">
                <div class="battery-level-fill ${capacityClass.replace('capacity-', 'battery-level-')}" 
                     style="width: ${battery.capacity}%"></div>
            </div>
            <p>Срок службы: ${battery.lifespan} лет</p>
            ${connectedDevices.length > 0 ? `
                <div class="connected-devices">
                    <strong>Подключен к:</strong>
                    <ul>
                        ${connectedDevices.map(device => `
                            <li>${device.name} 
                                <span class="status-${device.status}">
                                    ${device.status === 'on' ? 'Вкл' : 'Выкл'}
                                </span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            ` : '<p class="not-connected">🔌 Не подключен</p>'}
            <div class="card-actions">
                <button class="btn-primary edit-battery" data-id="${battery.id}">Редактировать</button>
                <button class="btn-danger delete-battery" data-id="${battery.id}">Удалить</button>
            </div>
        </div>
        `;
    }).join('');
    
    container.querySelectorAll('.edit-battery').forEach(button => {
        button.addEventListener('click', (e) => {
            const batteryId = parseInt(e.target.getAttribute('data-id'));
            openBatteryModal(batteryId, app);
        });
    });
    
    container.querySelectorAll('.delete-battery').forEach(button => {
        button.addEventListener('click', async (e) => {
            const batteryId = parseInt(e.target.getAttribute('data-id'));
            if (confirm('Вы уверены, что хотите удалить этот аккумулятор? Все подключения будут удалены.')) {
                await batteryAPI.delete(batteryId);
                app.refreshData();
            }
        });
    });
}

function renderConnections(connections, devices, batteries, app) {
    const container = document.getElementById('connectionsList');
    
    if (connections.length === 0) {
        container.innerHTML = '<div class="connection-item"><p style="text-align: center; color: var(--text-muted); margin: 0;">Нет активных подключений</p></div>';
        return;
    }
    
    container.innerHTML = connections.map(connection => {
        const device = devices.find(d => d.id === connection.device_id);
        const battery = batteries.find(b => b.id === connection.battery_id);
        
        if (!device || !battery) {
            return '';
        }
        
        const capacityClass = battery.capacity < 30 ? 'capacity-low' : battery.capacity < 70 ? 'capacity-medium' : 'capacity-high';
        
        return `
        <div class="connection-item">
            <div class="connection-info">
                <strong>${device.name}</strong> 🔄 <strong>${battery.name}</strong>
                <br>
                <small>Устройство: ${device.firmware_version}, ${device.status === 'on' ? 'Вкл' : 'Выкл'}</small>
                <br>
                <small>АКБ: ${battery.voltage}V, <span class="${capacityClass}">${battery.capacity}% емкости</span></small>
            </div>
            <button class="btn-danger disconnect-btn" data-connection-id="${connection.id}">Отключить</button>
        </div>
        `;
    }).join('');
    
    container.querySelectorAll('.disconnect-btn').forEach(button => {
        button.addEventListener('click', async (e) => {
            const connectionId = parseInt(e.target.getAttribute('data-connection-id'));
            if (confirm('Вы уверены, что хотите отключить этот АКБ от устройства?')) {
                await connectionAPI.delete(connectionId);
                app.refreshData();
                updateDeviceSelect();
                updateBatterySelect();
            }
        });
    });
}

function updateDeviceSelect() {
    const deviceSelect = document.getElementById('deviceSelect');
    deviceSelect.innerHTML = '<option value="">-- Выберите устройство --</option>' +
        devices.map(device => 
            `<option value="${device.id}">${device.name} (${device.firmware_version})</option>`
        ).join('');
}

function updateBatterySelect() {
    const batterySelect = document.getElementById('batterySelect');
    batterySelect.innerHTML = '<option value="">-- Выберите аккумулятор --</option>' +
        batteries.map(battery => 
            `<option value="${battery.id}">${battery.name} (${battery.voltage}V, ${battery.capacity}%)</option>`
        ).join('');
}

// Модальные окна
async function openDeviceModal(deviceId, app) {
    const modal = document.getElementById('deviceModal');
    const title = document.getElementById('deviceModalTitle');
    
    document.getElementById('deviceForm').reset();
    document.getElementById('deviceId').value = '';
    
    if (deviceId) {
        title.textContent = 'Редактировать устройство';
        const device = await deviceAPI.get(deviceId);
        
        if (device) {
            document.getElementById('deviceId').value = device.id;
            document.getElementById('deviceName').value = device.name;
            document.getElementById('firmwareVersion').value = device.firmware_version;
            document.getElementById('deviceStatus').value = device.status;
        }
    } else {
        title.textContent = 'Добавить устройство';
    }
    
    modal.style.display = 'block';
}

async function openBatteryModal(batteryId, app) {
    const modal = document.getElementById('batteryModal');
    const title = document.getElementById('batteryModalTitle');
    
    document.getElementById('batteryForm').reset();
    document.getElementById('batteryId').value = '';
    
    if (batteryId) {
        title.textContent = 'Редактировать аккумулятор';
        const battery = await batteryAPI.get(batteryId);
        
        if (battery) {
            document.getElementById('batteryId').value = battery.id;
            document.getElementById('batteryName').value = battery.name;
            document.getElementById('voltage').value = battery.voltage;
            document.getElementById('capacity').value = battery.capacity;
            document.getElementById('lifespan').value = battery.lifespan;
        }
    } else {
        title.textContent = 'Добавить аккумулятор';
    }
    
    modal.style.display = 'block';
}

// Главный класс приложения
class BatteryMonitorApp {
    constructor() {
        this.currentDevices = [];
        this.currentBatteries = [];
        this.currentConnections = [];
        
        this.init();
    }
    
    async init() {
        await this.loadData();
        this.setupTabs();
        this.setupModals();
        this.setupConnectionManager();
        this.render();
    }
    
    async loadData() {
        this.currentDevices = await deviceAPI.getAll();
        this.currentBatteries = await batteryAPI.getAll();
        this.currentConnections = await connectionAPI.getAll();
    }
    
    setupTabs() {
        const tabButtons = document.querySelectorAll('.tab-button');
        const tabContents = document.querySelectorAll('.tab-content');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabId = button.getAttribute('data-tab');
                
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                button.classList.add('active');
                document.getElementById(tabId).classList.add('active');
                
                if (tabId === 'connections') {
                    this.renderConnections();
                }
            });
        });
    }
    
    setupModals() {
        const deviceModal = document.getElementById('deviceModal');
        const deviceForm = document.getElementById('deviceForm');
        const deviceCloseBtn = deviceModal.querySelector('.close');
        const addDeviceButton = document.getElementById('addDeviceBtn');
        
        addDeviceButton.addEventListener('click', () => openDeviceModal(null, this));
        
        deviceCloseBtn.addEventListener('click', () => deviceModal.style.display = 'none');
        window.addEventListener('click', (e) => {
            if (e.target === deviceModal) {
                deviceModal.style.display = 'none';
            }
        });
        
        deviceForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('deviceName').value,
                firmware_version: document.getElementById('firmwareVersion').value,
                status: document.getElementById('deviceStatus').value
            };
            
            const deviceId = document.getElementById('deviceId').value;
            
            try {
                if (deviceId) {
                    await deviceAPI.update(parseInt(deviceId), formData);
                } else {
                    await deviceAPI.create(formData);
                }
                
                deviceModal.style.display = 'none';
                this.refreshData();
            } catch (error) {
                alert('Ошибка при сохранении устройства: ' + error.message);
            }
        });
        
        const batteryModal = document.getElementById('batteryModal');
        const batteryForm = document.getElementById('batteryForm');
        const batteryCloseBtn = batteryModal.querySelector('.close');
        const addBatteryButton = document.getElementById('addBatteryBtn');
        
        addBatteryButton.addEventListener('click', () => openBatteryModal(null, this));
        
        batteryCloseBtn.addEventListener('click', () => batteryModal.style.display = 'none');
        window.addEventListener('click', (e) => {
            if (e.target === batteryModal) {
                batteryModal.style.display = 'none';
            }
        });
        
        batteryForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('batteryName').value,
                voltage: document.getElementById('voltage').value,
                capacity: document.getElementById('capacity').value,
                lifespan: document.getElementById('lifespan').value
            };
            
            const batteryId = document.getElementById('batteryId').value;
            
            try {
                if (batteryId) {
                    await batteryAPI.update(parseInt(batteryId), formData);
                } else {
                    await batteryAPI.create(formData);
                }
                
                batteryModal.style.display = 'none';
                this.refreshData();
            } catch (error) {
                alert('Ошибка при сохранении аккумулятора: ' + error.message);
            }
        });
    }
    
    setupConnectionManager() {
        const connectButton = document.getElementById('connectBtn');
        
        updateDeviceSelect();
        updateBatterySelect();
        
        connectButton.addEventListener('click', async () => {
            const deviceId = parseInt(document.getElementById('deviceSelect').value);
            const batteryId = parseInt(document.getElementById('batterySelect').value);
            
            if (!deviceId || !batteryId) {
                alert('Пожалуйста, выберите устройство и аккумулятор');
                return;
            }
            
            try {
                await connectionAPI.create(deviceId, batteryId);
                this.refreshData();
                updateDeviceSelect();
                updateBatterySelect();
                
                document.getElementById('deviceSelect').value = '';
                document.getElementById('batterySelect').value = '';
                
                alert('Аккумулятор успешно подключен к устройству!');
            } catch (error) {
                alert('Ошибка при подключении: ' + error.message);
            }
        });
    }
    
    updateStats() {
        const totalDevices = this.currentDevices.length;
        const totalBatteries = this.currentBatteries.length;
        const activeConnections = this.currentConnections.length;
        const lowBatteries = this.currentBatteries.filter(b => b.capacity < 30).length;

        document.getElementById('totalDevices').textContent = totalDevices;
        document.getElementById('totalBatteries').textContent = totalBatteries;
        document.getElementById('activeConnections').textContent = activeConnections;
        document.getElementById('lowBatteries').textContent = lowBatteries;
    }
    
    render() {
        renderDeviceList(this.currentDevices, this);
        renderBatteryList(this.currentBatteries, this);
        this.renderConnections();
        this.updateStats();
    }
    
    renderConnections() {
        renderConnections(this.currentConnections, this.currentDevices, this.currentBatteries, this);
    }
    
    async refreshData() {
        await this.loadData();
        this.render();
    }
}

// Запуск приложения после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    new BatteryMonitorApp();
});