// 广东10个地市数据
const cities = [
    '广州', '深圳', '珠海', '汕头', '佛山', 
    '韶关', '湛江', '肇庆', '江门', '茂名'
];

// 全局数据存储
let globalData = {
    totalPUE: 1.45,
    totalPower: 2847,
    itPower: 1956,
    otherPower: 891,
    pueHistory: [],
    cityData: {},
    dataDetails: [],
    pueAlerts: [],
    auditAlerts: []
};

// 初始化城市数据
function initializeCityData() {
    cities.forEach(city => {
        globalData.cityData[city] = {
            pue: (Math.random() * 0.5 + 1.2).toFixed(2), // 1.2-1.7
            power: Math.floor(Math.random() * 500 + 200), // 200-700kW
            itPower: Math.floor(Math.random() * 300 + 150), // 150-450kW
            status: Math.random() > 0.1 ? 'online' : 'offline',
            lastUpdate: new Date(),
            dataPoints: Math.floor(Math.random() * 1000 + 500) // 数据点数
        };
    });
}

// 生成24小时PUE历史数据
function generatePUEHistory() {
    const now = new Date();
    globalData.pueHistory = [];
    
    for (let i = 23; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000);
        const baseValue = 1.45;
        const variation = (Math.sin(i * Math.PI / 12) * 0.1) + (Math.random() - 0.5) * 0.05;
        
        globalData.pueHistory.push({
            time: time.getHours() + ':00',
            value: Math.max(1.1, baseValue + variation).toFixed(2)
        });
    }
}

// 生成数据接入明细
function generateDataDetails() {
    globalData.dataDetails = cities.map(city => ({
        city: city,
        status: Math.random() > 0.05 ? 'online' : (Math.random() > 0.5 ? 'warning' : 'offline'),
        dataPoints: Math.floor(Math.random() * 1000 + 500),
        lastUpdate: new Date(Date.now() - Math.random() * 300000).toLocaleTimeString(),
        latency: Math.floor(Math.random() * 50 + 10) + 'ms'
    }));
}

// 生成PUE分析预警事件
function generatePUEAlerts() {
    const alertTypes = [
        { title: 'PUE值异常升高', desc: 'PUE值超过设定阈值1.6，需要检查制冷系统效率', level: 'high' },
        { title: 'PUE波动过大', desc: '近1小时内PUE波动超过0.1，建议检查负载均衡', level: 'medium' },
        { title: 'PUE趋势预测', desc: '基于历史数据预测，未来2小时PUE可能上升', level: 'low' },
        { title: '制冷效率下降', desc: '制冷系统效率下降导致PUE上升0.05', level: 'medium' },
        { title: 'UPS效率异常', desc: 'UPS系统效率低于95%，影响整体PUE表现', level: 'high' }
    ];
    
    globalData.pueAlerts = [];
    for (let i = 0; i < 5; i++) {
        const alert = alertTypes[i];
        const randomCity = cities[Math.floor(Math.random() * cities.length)];
        const time = new Date(Date.now() - Math.random() * 3600000);
        
        globalData.pueAlerts.push({
            ...alert,
            city: randomCity,
            time: time.toLocaleTimeString(),
            id: 'PUE_' + (i + 1)
        });
    }
}

// 生成IT用电稽核偏差预警事件
function generateAuditAlerts() {
    const alertTypes = [
        { title: 'IT负载计量偏差', desc: '实际IT用电与计量数据偏差超过5%', level: 'high' },
        { title: '电表数据异常', desc: '电表读数出现跳变，需要人工核实', level: 'medium' },
        { title: '功率因数偏低', desc: 'IT设备功率因数低于0.9，影响用电效率', level: 'medium' },
        { title: '负载不均衡', desc: '各相负载不均衡，最大偏差达到15%', level: 'low' },
        { title: '计量精度告警', desc: '电能表计量精度可能存在问题，建议校准', level: 'high' }
    ];
    
    globalData.auditAlerts = [];
    for (let i = 0; i < 5; i++) {
        const alert = alertTypes[i];
        const randomCity = cities[Math.floor(Math.random() * cities.length)];
        const time = new Date(Date.now() - Math.random() * 3600000);
        
        globalData.auditAlerts.push({
            ...alert,
            city: randomCity,
            time: time.toLocaleTimeString(),
            id: 'AUDIT_' + (i + 1)
        });
    }
}

// 更新时间显示
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    document.getElementById('currentTime').textContent = timeString;
}

// 更新全网指标
function updateGlobalMetrics() {
    // 保存旧值用于趋势计算
    const oldPUE = parseFloat(globalData.totalPUE);
    const oldTotalPower = globalData.totalPower;
    const oldItPower = globalData.itPower;
    const oldOtherPower = globalData.otherPower;
    
    // 模拟数据变化
    globalData.totalPUE = (Math.random() * 0.1 + 1.4).toFixed(2);
    globalData.totalPower = Math.floor(Math.random() * 200 + 2750);
    globalData.itPower = Math.floor(globalData.totalPower * 0.68 + Math.random() * 50);
    globalData.otherPower = globalData.totalPower - globalData.itPower;
    
    // 更新显示值
    document.getElementById('totalPUE').textContent = globalData.totalPUE;
    document.getElementById('totalPower').textContent = globalData.totalPower.toLocaleString();
    document.getElementById('itPower').textContent = globalData.itPower.toLocaleString();
    document.getElementById('otherPower').textContent = globalData.otherPower.toLocaleString();
    
    // 更新趋势显示
    updateTrend('totalPUE', parseFloat(globalData.totalPUE), oldPUE, true); // PUE越低越好
    updateTrend('totalPower', globalData.totalPower, oldTotalPower);
    updateTrend('itPower', globalData.itPower, oldItPower);
    updateTrend('otherPower', globalData.otherPower, oldOtherPower);
}

// 更新趋势显示
function updateTrend(elementId, newValue, oldValue, reverse = false) {
    const container = document.getElementById(elementId).parentElement;
    let trendElement = container.querySelector('.metric-trend');
    
    if (!trendElement) {
        trendElement = document.createElement('div');
        trendElement.className = 'metric-trend';
        container.appendChild(trendElement);
    }
    
    const diff = newValue - oldValue;
    const percentage = oldValue !== 0 ? Math.abs(diff / oldValue * 100).toFixed(1) : 0;
    
    if (Math.abs(diff) < 0.01 && elementId === 'totalPUE') return; // PUE变化太小不显示
    if (Math.abs(diff) < 1 && elementId !== 'totalPUE') return; // 其他指标变化太小不显示
    
    let arrow, className, text;
    
    if (diff > 0) {
        arrow = '↑';
        className = reverse ? 'trend-down' : 'trend-up'; // PUE上升是不好的
        text = elementId === 'totalPUE' ? `${arrow} ${Math.abs(diff).toFixed(2)}` : `${arrow} ${percentage}%`;
    } else {
        arrow = '↓';
        className = reverse ? 'trend-up' : 'trend-down'; // PUE下降是好的
        text = elementId === 'totalPUE' ? `${arrow} ${Math.abs(diff).toFixed(2)}` : `${arrow} ${percentage}%`;
    }
    
    trendElement.textContent = text;
    trendElement.className = `metric-trend ${className}`;
}

// 创建PUE曲线图
function createPUEChart() {
    const ctx = document.getElementById('pueChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: globalData.pueHistory.map(item => item.time),
            datasets: [{
                label: 'PUE值',
                data: globalData.pueHistory.map(item => parseFloat(item.value)),
                borderColor: '#00d4ff',
                backgroundColor: 'rgba(0, 212, 255, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#00d4ff',
                pointBorderColor: '#ffffff',
                pointRadius: 3,
                pointHoverRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#ffffff',
                        maxTicksLimit: 12
                    }
                },
                y: {
                    min: 1.0,
                    max: 2.0,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#ffffff',
                        callback: function(value) {
                            return value.toFixed(1);
                        }
                    }
                }
            },
            elements: {
                point: {
                    hoverBackgroundColor: '#00ff88'
                }
            }
        }
    });
}

// 更新PUE排行榜
function updatePUERanking() {
    const rankingContainer = document.getElementById('pueRanking');
    
    // 按PUE值排序（越低越好）
    const sortedCities = Object.entries(globalData.cityData)
        .sort(([,a], [,b]) => parseFloat(a.pue) - parseFloat(b.pue));
    
    rankingContainer.innerHTML = '';
    
    sortedCities.forEach(([city, data], index) => {
        const item = document.createElement('div');
        item.className = 'ranking-item';
        
        const isWarning = parseFloat(data.pue) > 1.6;
        
        item.innerHTML = `
            <div class="ranking-number ${index < 3 ? 'top3' : 'normal'}">${index + 1}</div>
            <div class="ranking-city">${city}</div>
            <div class="ranking-value ${isWarning ? 'warning' : ''}">${data.pue}</div>
        `;
        
        rankingContainer.appendChild(item);
    });
}

// 更新数据接入明细
function updateDataDetails() {
    const container = document.getElementById('dataDetails');
    
    const table = document.createElement('table');
    table.innerHTML = `
        <thead>
            <tr>
                <th>地市</th>
                <th>状态</th>
                <th>数据点</th>
                <th>延迟</th>
                <th>更新时间</th>
            </tr>
        </thead>
        <tbody>
            ${globalData.dataDetails.map(item => `
                <tr>
                    <td>${item.city}</td>
                    <td>
                        <span class="status-indicator ${item.status}"></span>
                        <span class="status-${item.status}">${
                            item.status === 'online' ? '在线' : 
                            item.status === 'warning' ? '告警' : '离线'
                        }</span>
                    </td>
                    <td>${item.dataPoints.toLocaleString()}</td>
                    <td>${item.latency}</td>
                    <td>${item.lastUpdate}</td>
                </tr>
            `).join('')}
        </tbody>
    `;
    
    container.innerHTML = '';
    container.appendChild(table);
}

// 切换预警标签页
function switchTab(type) {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    updateAlertList(type);
}

// 更新预警列表
function updateAlertList(type = 'pue') {
    const container = document.getElementById('alertList');
    const alerts = type === 'pue' ? globalData.pueAlerts : globalData.auditAlerts;
    
    container.innerHTML = '';
    
    alerts.forEach(alert => {
        const item = document.createElement('div');
        item.className = 'alert-item';
        
        item.innerHTML = `
            <div class="alert-header">
                <span class="alert-level ${alert.level}">${
                    alert.level === 'high' ? '高' : 
                    alert.level === 'medium' ? '中' : '低'
                }</span>
                <span class="alert-time">${alert.time}</span>
            </div>
            <div class="alert-title">[${alert.city}] ${alert.title}</div>
            <div class="alert-desc">${alert.desc}</div>
        `;
        
        container.appendChild(item);
    });
}

// 数据刷新
function refreshData() {
    // 更新城市数据
    cities.forEach(city => {
        const data = globalData.cityData[city];
        // 小幅度随机变化
        data.pue = Math.max(1.1, Math.min(2.0, 
            parseFloat(data.pue) + (Math.random() - 0.5) * 0.02)).toFixed(2);
        data.power = Math.max(100, data.power + Math.floor((Math.random() - 0.5) * 20));
        data.itPower = Math.max(80, data.itPower + Math.floor((Math.random() - 0.5) * 15));
    });
    
    // 更新数据接入明细的时间
    globalData.dataDetails.forEach(item => {
        if (Math.random() > 0.7) { // 30%概率更新时间
            item.lastUpdate = new Date().toLocaleTimeString();
            item.latency = Math.floor(Math.random() * 50 + 10) + 'ms';
        }
    });
    
    updateGlobalMetrics();
    updatePUERanking();
    updateDataDetails();
}

// 初始化函数
function initialize() {
    initializeCityData();
    generatePUEHistory();
    generateDataDetails();
    generatePUEAlerts();
    generateAuditAlerts();
    
    updateTime();
    updateGlobalMetrics();
    createPUEChart();
    updatePUERanking();
    updateDataDetails();
    updateAlertList('pue');
    
    // 设置定时器
    setInterval(updateTime, 1000);
    setInterval(refreshData, 5000); // 每5秒刷新一次数据
    
    // 每小时更新一次PUE历史数据
    setInterval(() => {
        generatePUEHistory();
        createPUEChart();
    }, 3600000);
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initialize);

// 导出函数供HTML调用
window.switchTab = switchTab;