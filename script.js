// Global variables
let allData = [];
let filteredData = [];
let currentDepartmentFilter = '';
let currentSearchTerm = '';
let sortColumn = -1;
let sortDirection = 1;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadData();
    setupEventListeners();
});

// Load data from JSON file
function loadData() {
    fetch('data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to load data');
            }
            return response.json();
        })
        .then(data => {
            allData = data.services;
            filteredData = [...allData];
            
            // Set last updated date
            document.getElementById('lastUpdate').textContent = data.lastUpdated || new Date().toLocaleDateString('id-ID');
            
            renderTable();
            updateCounts();
        })
        .catch(error => {
            console.error('Error loading data:', error);
            document.getElementById('tableBody').innerHTML = '<tr><td colspan="5" class="empty-state">⚠️ Gagal memuat data. Silakan coba lagi nanti.</td></tr>';
        });
}

// Setup event listeners
function setupEventListeners() {
    // Navigation links - remove active class from all, add to clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Filter by department
function filterByDepartment(dept) {
    currentDepartmentFilter = dept;
    currentSearchTerm = ''; // Reset search
    document.getElementById('searchInput').value = '';
    applyFilters();
}

// Search services
function searchServices() {
    currentSearchTerm = document.getElementById('searchInput').value.toLowerCase();
    applyFilters();
}

// Apply all filters
function applyFilters() {
    filteredData = allData.filter(item => {
        const matchDepartment = !currentDepartmentFilter || item.departemen === currentDepartmentFilter;
        const matchSearch = !currentSearchTerm || 
                           item.parameter.toLowerCase().includes(currentSearchTerm) ||
                           item.departemen.toLowerCase().includes(currentSearchTerm) ||
                           item.nomor.toString().includes(currentSearchTerm);
        
        return matchDepartment && matchSearch;
    });
    
    // Reset sort when filtering
    sortColumn = -1;
    sortDirection = 1;
    
    renderTable();
    updateCounts();
}

// Render table
function renderTable() {
    const tableBody = document.getElementById('tableBody');
    
    if (filteredData.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" class="empty-state"><p>📭 Tidak ada data ditemukan</p></td></tr>';
        return;
    }
    
    tableBody.innerHTML = filteredData.map((item, index) => `
        <tr>
            <td>${item.nomor}</td>
            <td>${item.parameter}</td>
            <td><span class="departemen-badge">${item.departemen}</span></td>
            <td class="price">Rp ${formatNumber(item.pribadi)}</td>
            <td class="price">Rp ${formatNumber(item.swasta)}</td>
        </tr>
    `).join('');
}

// Sort table
function sortTable(columnIndex) {
    if (sortColumn === columnIndex) {
        sortDirection *= -1;
    } else {
        sortColumn = columnIndex;
        sortDirection = 1;
    }
    
    const columnNames = ['nomor', 'parameter', 'departemen', 'pribadi', 'swasta'];
    const sortKey = columnNames[columnIndex];
    
    filteredData.sort((a, b) => {
        let aVal = a[sortKey];
        let bVal = b[sortKey];
        
        // Handle numeric values
        if (typeof aVal === 'number' && typeof bVal === 'number') {
            return (aVal - bVal) * sortDirection;
        }
        
        // Handle string values
        if (typeof aVal === 'string' && typeof bVal === 'string') {
            return aVal.localeCompare(bVal) * sortDirection;
        }
        
        return 0;
    });
    
    renderTable();
}

// Update counts
function updateCounts() {
    document.getElementById('totalCount').textContent = allData.length;
    document.getElementById('displayCount').textContent = filteredData.length;
}

// Format number to Indonesian format
function formatNumber(num) {
    return new Intl.NumberFormat('id-ID').format(num);
}

// Download as CSV
function downloadCSV() {
    if (filteredData.length === 0) {
        alert('Tidak ada data untuk diunduh');
        return;
    }
    
    // Create CSV header
    const headers = ['No', 'Parameter', 'Departemen', 'Harga Pribadi (Rp)', 'Harga Swasta (Rp)'];
    
    // Create CSV rows
    const rows = filteredData.map(item => [
        item.nomor,
        `"${item.parameter}"`,
        item.departemen,
        item.pribadi,
        item.swasta
    ]);
    
    // Combine headers and rows
    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(','))
    ].join('\n');
    
    // Add BOM for UTF-8 encoding (important for proper display of Indonesian characters)
    const BOM = '\uFEFF';
    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
    
    // Create download link
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `Tarif_Labkesda_DKI_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show success message
    showNotification('✅ File CSV berhasil diunduh!');
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #27ae60;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease-in-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Export functions for global use
window.filterByDepartment = filterByDepartment;
window.searchServices = searchServices;
window.sortTable = sortTable;
window.downloadCSV = downloadCSV;
