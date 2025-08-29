// 全局变量
let currentTab = 'asset';
let charts = {};
let currentImportTarget = '';

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    initializeCharts();
    loadSampleData();
});

// 标签切换功能
function initializeTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            switchTab(tabId);
        });
    });
}

function switchTab(tabId) {
    // 移除所有活动状态
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // 添加新的活动状态
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
    document.getElementById(tabId).classList.add('active');
    
    currentTab = tabId;
    
    // 重新渲染当前标签的图表
    setTimeout(() => {
        renderChartsForTab(tabId);
    }, 100);
}

// 初始化所有图表
function initializeCharts() {
    // 数据资产图表
    initAssetCharts();
    // 数据开发图表
    initDevelopmentCharts();
    // 数据质量图表
    initQualityCharts();
    // 数据集成图表
    initIntegrationCharts();
    // 数据服务图表
    initServiceCharts();
    // 数据标准图表
    initStandardCharts();
}

// 数据资产图表初始化
function initAssetCharts() {
    // 数据分类分布饼图
    const assetClassificationCtx = document.getElementById('assetClassificationChart');
    if (assetClassificationCtx) {
        charts.assetClassification = new Chart(assetClassificationCtx, {
            type: 'pie',
            data: {
                labels: ['业务数据', '基础数据', '元数据', '主数据', '参考数据'],
                datasets: [{
                    data: [35, 25, 20, 15, 5],
                    backgroundColor: [
                        '#667eea',
                        '#764ba2',
                        '#f093fb',
                        '#f5576c',
                        '#4facfe'
                    ],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right'
                    }
                }
            }
        });
    }
    
    // 主题域资产排行柱状图
    const assetRankingCtx = document.getElementById('assetRankingChart');
    if (assetRankingCtx) {
        charts.assetRanking = new Chart(assetRankingCtx, {
            type: 'bar',
            data: {
                labels: ['客户管理', '订单管理', '产品管理', '财务管理', '库存管理', '人力资源'],
                datasets: [{
                    label: '表数量',
                    data: [120, 95, 87, 76, 65, 54],
                    backgroundColor: 'rgba(102, 126, 234, 0.8)',
                    borderColor: '#667eea',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

// 数据开发图表初始化
function initDevelopmentCharts() {
    // 脚本分类分布
    const scriptDistributionCtx = document.getElementById('scriptDistributionChart');
    if (scriptDistributionCtx) {
        charts.scriptDistribution = new Chart(scriptDistributionCtx, {
            type: 'doughnut',
            data: {
                labels: ['ETL脚本', 'SQL查询', '数据清洗', '数据转换', '数据验证'],
                datasets: [{
                    data: [40, 25, 15, 12, 8],
                    backgroundColor: [
                        '#667eea',
                        '#764ba2',
                        '#f093fb',
                        '#f5576c',
                        '#4facfe'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right'
                    }
                }
            }
        });
    }
    
    // 作业运行趋势
    const jobTrendCtx = document.getElementById('jobTrendChart');
    if (jobTrendCtx) {
        charts.jobTrend = new Chart(jobTrendCtx, {
            type: 'line',
            data: {
                labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
                datasets: [{
                    label: '成功作业',
                    data: [450, 520, 480, 590, 620, 680],
                    borderColor: '#2ecc71',
                    backgroundColor: 'rgba(46, 204, 113, 0.1)',
                    tension: 0.4
                }, {
                    label: '失败作业',
                    data: [25, 30, 22, 28, 35, 32],
                    borderColor: '#e74c3c',
                    backgroundColor: 'rgba(231, 76, 60, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

// 数据质量图表初始化
function initQualityCharts() {
    // 质量规则分类
    const qualityRulesCtx = document.getElementById('qualityRulesChart');
    if (qualityRulesCtx) {
        charts.qualityRules = new Chart(qualityRulesCtx, {
            type: 'bar',
            data: {
                labels: ['完整性检查', '准确性验证', '一致性校验', '及时性监控', '唯一性检测'],
                datasets: [{
                    label: '规则数量',
                    data: [45, 38, 32, 28, 25],
                    backgroundColor: [
                        '#ff6b6b',
                        '#4ecdc4',
                        '#45b7d1',
                        '#96ceb4',
                        '#ffeaa7'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // 质量得分仪表盘
    const qualityScoreCtx = document.getElementById('qualityScoreGauge');
    if (qualityScoreCtx) {
        charts.qualityScore = new Chart(qualityScoreCtx, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [87.5, 12.5],
                    backgroundColor: ['#667eea', '#f0f2f5'],
                    borderWidth: 0,
                    cutout: '80%'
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
                elements: {
                    arc: {
                        roundedCornersFor: 0
                    }
                }
            },
            plugins: [{
                beforeDraw: function(chart) {
                    const width = chart.width,
                          height = chart.height,
                          ctx = chart.ctx;
                    
                    ctx.restore();
                    const fontSize = (height / 114).toFixed(2);
                    ctx.font = fontSize + "em sans-serif";
                    ctx.textBaseline = "middle";
                    
                    const text = "87.5",
                          textX = Math.round((width - ctx.measureText(text).width) / 2),
                          textY = height / 2;
                    
                    ctx.fillText(text, textX, textY);
                    ctx.save();
                }
            }]
        });
    }
}

// 数据集成图表初始化
function initIntegrationCharts() {
    // 数据类型分布
    const integrationTypesCtx = document.getElementById('integrationTypesChart');
    if (integrationTypesCtx) {
        charts.integrationTypes = new Chart(integrationTypesCtx, {
            type: 'pie',
            data: {
                labels: ['关系型数据库', '文件系统', 'API接口', '消息队列', '大数据平台'],
                datasets: [{
                    data: [45, 25, 15, 10, 5],
                    backgroundColor: [
                        '#3498db',
                        '#2ecc71',
                        '#f39c12',
                        '#e74c3c',
                        '#9b59b6'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right'
                    }
                }
            }
        });
    }
}

// 数据服务图表初始化
function initServiceCharts() {
    // API调用趋势
    const serviceCallsCtx = document.getElementById('serviceCallsChart');
    if (serviceCallsCtx) {
        charts.serviceCalls = new Chart(serviceCallsCtx, {
            type: 'line',
            data: {
                labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
                datasets: [{
                    label: '调用次数',
                    data: [1200, 800, 2500, 3200, 2800, 1500],
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

// 数据标准图表初始化
function initStandardCharts() {
    // 标准类型分布
    const standardTypesCtx = document.getElementById('standardTypesChart');
    if (standardTypesCtx) {
        charts.standardTypes = new Chart(standardTypesCtx, {
            type: 'bar',
            data: {
                labels: ['数据分类标准', '编码标准', '数据接入标准', '指标体系标准', '业务术语标准'],
                datasets: [{
                    label: '标准数量',
                    data: [25, 18, 15, 12, 8],
                    backgroundColor: 'rgba(102, 126, 234, 0.8)',
                    borderColor: '#667eea',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                scales: {
                    x: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

// 根据标签渲染图表
function renderChartsForTab(tabId) {
    switch(tabId) {
        case 'asset':
            if (charts.assetClassification) charts.assetClassification.resize();
            if (charts.assetRanking) charts.assetRanking.resize();
            break;
        case 'development':
            if (charts.scriptDistribution) charts.scriptDistribution.resize();
            if (charts.jobTrend) charts.jobTrend.resize();
            break;
        case 'quality':
            if (charts.qualityRules) charts.qualityRules.resize();
            if (charts.qualityScore) charts.qualityScore.resize();
            break;
        case 'integration':
            if (charts.integrationTypes) charts.integrationTypes.resize();
            break;
        case 'service':
            if (charts.serviceCalls) charts.serviceCalls.resize();
            break;
        case 'standard':
            if (charts.standardTypes) charts.standardTypes.resize();
            break;
    }
}

// 加载示例数据
function loadSampleData() {
    // API排行表格数据
    const apiRankingData = [
        { rank: 1, name: '用户信息查询API', calls: 45678, avgTime: 120, successRate: '99.8%' },
        { rank: 2, name: '订单数据API', calls: 32145, avgTime: 85, successRate: '99.5%' },
        { rank: 3, name: '产品目录API', calls: 28934, avgTime: 95, successRate: '99.2%' },
        { rank: 4, name: '库存查询API', calls: 21567, avgTime: 110, successRate: '98.9%' },
        { rank: 5, name: '支付接口API', calls: 18923, avgTime: 150, successRate: '99.9%' }
    ];
    
    const apiTableBody = document.getElementById('apiRankingTableBody');
    if (apiTableBody) {
        apiTableBody.innerHTML = apiRankingData.map(item => `
            <tr>
                <td>${item.rank}</td>
                <td>${item.name}</td>
                <td>${item.calls.toLocaleString()}</td>
                <td>${item.avgTime}</td>
                <td>${item.successRate}</td>
            </tr>
        `).join('');
    }
    
    // 标准引用排行表格数据
    const standardRankingData = [
        { rank: 1, name: '客户信息数据标准', citations: 156, type: '数据分类标准', status: '有效' },
        { rank: 2, name: '产品编码标准', citations: 134, type: '编码标准', status: '有效' },
        { rank: 3, name: '订单状态标准', citations: 98, type: '业务术语标准', status: '有效' },
        { rank: 4, name: '财务科目标准', citations: 87, type: '指标体系标准', status: '有效' },
        { rank: 5, name: '地区编码标准', citations: 76, type: '编码标准', status: '修订中' }
    ];
    
    const standardTableBody = document.getElementById('standardRankingTableBody');
    if (standardTableBody) {
        standardTableBody.innerHTML = standardRankingData.map(item => `
            <tr>
                <td>${item.rank}</td>
                <td>${item.name}</td>
                <td>${item.citations}</td>
                <td>${item.type}</td>
                <td><span class="status ${item.status === '有效' ? 'active' : 'pending'}">${item.status}</span></td>
            </tr>
        `).join('');
    }
}

// 刷新数据功能
function refreshData() {
    const refreshBtn = document.querySelector('.btn-refresh');
    refreshBtn.classList.add('refreshing');
    
    // 模拟数据刷新
    setTimeout(() => {
        refreshBtn.classList.remove('refreshing');
        // 这里可以添加实际的数据刷新逻辑
        console.log('数据已刷新');
    }, 1000);
}

// 导出数据功能
function exportData() {
    const data = getCurrentTabData();
    const filename = `${getTabName(currentTab)}_${new Date().toISOString().split('T')[0]}.xlsx`;
    
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, getTabName(currentTab));
    XLSX.writeFile(wb, filename);
}

// 获取当前标签的数据
function getCurrentTabData() {
    // 根据当前标签返回相应的数据
    switch(currentTab) {
        case 'asset':
            return [
                { 指标: '数据表总数', 数值: 1234, 趋势: '+5.2%' },
                { 指标: '数据量(GB)', 数值: 45.6, 趋势: '+12.3%' },
                { 指标: '字段总数', 数值: 8765, 趋势: '-2.1%' },
                { 指标: '主题域数量', 数值: 23, 趋势: '+8.7%' }
            ];
        case 'development':
            return [
                { 指标: '脚本总数', 数值: 456, 趋势: '+3.4%' },
                { 指标: '作业总数', 数值: 789, 趋势: '+7.8%' },
                { 指标: '运行中作业', 数值: 23, 趋势: '-1.2%' },
                { 指标: '成功率', 数值: '95.6%', 趋势: '+2.3%' }
            ];
        case 'quality':
            return [
                { 指标: '质量规则总数', 数值: 234, 趋势: '+4.5%' },
                { 指标: '异常记录数', 数值: 1567, 趋势: '-8.9%' },
                { 指标: '数据质量得分', 数值: 87.5, 趋势: '+1.8%' },
                { 指标: '规则执行率', 数值: '98.2%', 趋势: '+0.5%' }
            ];
        case 'integration':
            return [
                { 指标: '总行数(万)', 数值: 2345, 趋势: '+15.6%' },
                { 指标: '总容量(GB)', 数值: 567.8, 趋势: '+22.1%' },
                { 指标: '今日新增行数', 数值: 12456, 趋势: '+8.3%' },
                { 指标: '接入系统数', 数值: 45, 趋势: '+6.7%' }
            ];
        case 'service':
            return [
                { 指标: 'API总数', 数值: 156, 趋势: '+12.5%' },
                { 指标: '今日调用次数', 数值: 45678, 趋势: '+18.9%' },
                { 指标: '今日失败次数', 数值: 234, 趋势: '-5.6%' },
                { 指标: '累计调用次数', 数值: '2.3M', 趋势: '+25.4%' }
            ];
        case 'standard':
            return [
                { 指标: '标准总数', 数值: 89, 趋势: '+3.5%' },
                { 指标: '已废弃', 数值: 12, 趋势: '-2.1%' },
                { 指标: '本月新增', 数值: 5, 趋势: '+25.0%' },
                { 指标: '本月修订', 数值: 8, 趋势: '+14.3%' }
            ];
        default:
            return [];
    }
}

// 获取标签名称
function getTabName(tabId) {
    const tabNames = {
        'asset': '数据资产',
        'development': '数据开发',
        'quality': '数据质量',
        'integration': '数据集成',
        'service': '数据服务',
        'standard': '数据标准'
    };
    return tabNames[tabId] || '未知';
}

// 数据导入功能
function importData(target) {
    currentImportTarget = target;
    document.getElementById('importModal').style.display = 'block';
}

// 选择导入类型
function selectImportType(type) {
    // 移除所有选中状态
    document.querySelectorAll('.import-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // 隐藏所有导入区域
    document.querySelectorAll('.import-area').forEach(area => {
        area.style.display = 'none';
    });
    
    // 显示选中的导入类型
    if (type === 'file') {
        document.querySelector('.import-option:first-child').classList.add('selected');
        document.getElementById('fileImportArea').style.display = 'block';
    } else if (type === 'manual') {
        document.querySelector('.import-option:last-child').classList.add('selected');
        document.getElementById('manualImportArea').style.display = 'block';
    }
}

// 处理文件选择
function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const firstSheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet);
            
            console.log('导入的数据:', jsonData);
            // 这里可以处理导入的数据
        };
        reader.readAsArrayBuffer(file);
    }
}

// 添加手动输入行
function addRow() {
    const tableBody = document.querySelector('#manualInputTable tbody');
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td><input type="text" placeholder="输入名称"></td>
        <td><input type="number" placeholder="输入数值"></td>
        <td><select><option>类型1</option><option>类型2</option></select></td>
        <td><button onclick="removeRow(this)"><i class="fas fa-trash"></i></button></td>
    `;
    tableBody.appendChild(newRow);
}

// 删除手动输入行
function removeRow(button) {
    const row = button.closest('tr');
    row.remove();
}

// 关闭导入模态框
function closeImportModal() {
    document.getElementById('importModal').style.display = 'none';
    // 重置表单
    document.getElementById('fileInput').value = '';
    document.querySelectorAll('.import-option').forEach(option => {
        option.classList.remove('selected');
    });
    document.querySelectorAll('.import-area').forEach(area => {
        area.style.display = 'none';
    });
}

// 确认导入
function confirmImport() {
    const selectedOption = document.querySelector('.import-option.selected');
    if (!selectedOption) {
        alert('请选择导入方式');
        return;
    }
    
    if (selectedOption.querySelector('span').textContent === '上传文件') {
        const fileInput = document.getElementById('fileInput');
        if (!fileInput.files[0]) {
            alert('请选择要导入的文件');
            return;
        }
        // 处理文件导入
        console.log('文件导入确认');
    } else {
        // 处理手动输入导入
        const rows = document.querySelectorAll('#manualInputTable tbody tr');
        const data = [];
        rows.forEach(row => {
            const inputs = row.querySelectorAll('input, select');
            if (inputs[0].value && inputs[1].value) {
                data.push({
                    name: inputs[0].value,
                    value: inputs[1].value,
                    type: inputs[2].value
                });
            }
        });
        console.log('手动输入数据:', data);
    }
    
    closeImportModal();
    alert('数据导入成功！');
}

// 更新资产排行图表
function updateAssetRanking(metric) {
    if (!charts.assetRanking) return;
    
    const data = {
        'tables': [120, 95, 87, 76, 65, 54],
        'data': [2.5, 1.8, 1.6, 1.2, 0.9, 0.7],
        'columns': [1200, 950, 870, 760, 650, 540]
    };
    
    const labels = {
        'tables': '表数量',
        'data': '数据量(TB)',
        'columns': '字段数'
    };
    
    charts.assetRanking.data.datasets[0].data = data[metric];
    charts.assetRanking.data.datasets[0].label = labels[metric];
    charts.assetRanking.update();
}

// 点击模态框外部关闭
window.onclick = function(event) {
    const modal = document.getElementById('importModal');
    if (event.target === modal) {
        closeImportModal();
    }
}

// 文件拖拽功能
document.addEventListener('DOMContentLoaded', function() {
    const dropZone = document.querySelector('.file-drop-zone');
    if (dropZone) {
        dropZone.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = '#667eea';
            this.style.backgroundColor = '#f8f9fa';
        });
        
        dropZone.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.style.borderColor = '#d9d9d9';
            this.style.backgroundColor = 'transparent';
        });
        
        dropZone.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.borderColor = '#d9d9d9';
            this.style.backgroundColor = 'transparent';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                document.getElementById('fileInput').files = files;
                handleFileSelect({ target: { files: files } });
            }
        });
    }
});