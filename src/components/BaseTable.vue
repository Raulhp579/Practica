<script>
import DataTable from 'datatables.net-vue3';
import DataTablesCore from 'datatables.net-dt';
import 'datatables.net-dt/css/dataTables.dataTables.min.css';

DataTable.use(DataTablesCore);

export default {
    components: {
        DataTable,
    },
    props: {
        cabeceras: {
            type: Array,
            required: true,
            default: () => [],
        },
        datos: {
            type: Array,
            required: true,
            default: () => [],
        },
    },
    computed: {
        tableOptions() {
            return {
                pageLength: 5,
                lengthMenu: [5, 10, 25, 50],
                language: {
                    search: 'Buscar:',
                    lengthMenu: 'Mostrar _MENU_ registros',
                    info: 'Mostrando _START_ a _END_ de _TOTAL_',
                    infoEmpty: 'Sin registros',
                    infoFiltered: '(filtrado de _MAX_ en total)',
                    zeroRecords: 'No se encontraron resultados',
                    paginate: {
                        first: '«',
                        last: '»',
                        next: '›',
                        previous: '‹',
                    },
                },
            };
        },
    },
};
</script>

<template>
    <div class="base-table">
        <DataTable
            class="display stripe hover"
            :columns="cabeceras"
            :data="datos"
            :options="tableOptions"
        />
    </div>
</template>

<style scoped>
.base-table {
    --table-accent: #6366f1;
    --table-accent-dark: #4f46e5;
    --table-header: #1e1b4b;
    --table-border: #e2e8f0;
    --table-row-hover: #eef2ff;
    --table-text: #334155;
    --table-muted: #64748b;

    margin-top: 1rem;
    padding: 1.5rem;
    background: linear-gradient(145deg, #ffffff 0%, #f8fafc 100%);
    border-radius: 16px;
    border: 1px solid var(--table-border);
    box-shadow:
        0 4px 6px -1px rgb(0 0 0 / 0.07),
        0 10px 24px -4px rgb(99 102 241 / 0.12);
}

.base-table :deep(.dataTables_wrapper) {
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    color: var(--table-text);
}

/* Toolbar: length + search */
.base-table :deep(.dataTables_length),
.base-table :deep(.dataTables_filter) {
    margin-bottom: 1.25rem;
}

.base-table :deep(.dataTables_length label),
.base-table :deep(.dataTables_filter label) {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--table-muted);
}

.base-table :deep(.dataTables_length select),
.base-table :deep(.dataTables_filter input) {
    padding: 0.5rem 0.75rem;
    border: 1px solid var(--table-border);
    border-radius: 8px;
    font-size: 0.875rem;
    color: var(--table-text);
    background: #fff;
    outline: none;
    transition:
        border-color 0.2s,
        box-shadow 0.2s;
}

.base-table :deep(.dataTables_filter input) {
    min-width: 200px;
}

.base-table :deep(.dataTables_length select:focus),
.base-table :deep(.dataTables_filter input:focus) {
    border-color: var(--table-accent);
    box-shadow: 0 0 0 3px rgb(99 102 241 / 0.2);
}

/* Table */
.base-table :deep(table.dataTable) {
    width: 100% !important;
    border-collapse: separate;
    border-spacing: 0;
    border: none;
}

.base-table :deep(table.dataTable thead th) {
    padding: 0.875rem 1rem;
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #fff;
    background: linear-gradient(135deg, var(--table-header) 0%, #312e81 100%);
    border: none;
    border-bottom: 2px solid var(--table-accent);
}

.base-table :deep(table.dataTable thead th:first-child) {
    border-radius: 10px 0 0 0;
}

.base-table :deep(table.dataTable thead th:last-child) {
    border-radius: 0 10px 0 0;
}

.base-table :deep(table.dataTable tbody td) {
    padding: 0.75rem 1rem;
    font-size: 0.9375rem;
    border-bottom: 1px solid var(--table-border);
    vertical-align: middle;
}

.base-table :deep(table.dataTable tbody tr) {
    transition: background-color 0.15s ease;
}

.base-table :deep(table.dataTable.stripe tbody tr.odd) {
    background-color: #fff;
}

.base-table :deep(table.dataTable.stripe tbody tr.even) {
    background-color: #f8fafc;
}

.base-table :deep(table.dataTable.hover tbody tr:hover) {
    background-color: var(--table-row-hover) !important;
}

.base-table :deep(table.dataTable tbody tr:last-child td:first-child) {
    border-radius: 0 0 0 10px;
}

.base-table :deep(table.dataTable tbody tr:last-child td:last-child) {
    border-radius: 0 0 10px 0;
}

/* Sorting arrows — lighter on dark header */
.base-table :deep(table.dataTable thead .dt-orderable-asc span.dt-column-order::before),
.base-table :deep(table.dataTable thead .dt-orderable-desc span.dt-column-order::after) {
    opacity: 0.85;
}

/* Footer: info + pagination */
.base-table :deep(.dataTables_info) {
    margin-top: 1.25rem;
    font-size: 0.8125rem;
    color: var(--table-muted);
}

.base-table :deep(.dataTables_paginate) {
    margin-top: 1.25rem;
}

.base-table :deep(.dataTables_paginate .paginate_button) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 2.25rem;
    height: 2.25rem;
    margin: 0 2px;
    padding: 0 0.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--table-text) !important;
    background: #fff !important;
    border: 1px solid var(--table-border) !important;
    border-radius: 8px !important;
    cursor: pointer;
    transition:
        background 0.2s,
        color 0.2s,
        border-color 0.2s;
}

.base-table :deep(.dataTables_paginate .paginate_button:hover) {
    color: var(--table-accent-dark) !important;
    background: var(--table-row-hover) !important;
    border-color: var(--table-accent) !important;
}

.base-table :deep(.dataTables_paginate .paginate_button.current),
.base-table :deep(.dataTables_paginate .paginate_button.current:hover) {
    color: #fff !important;
    background: linear-gradient(135deg, var(--table-accent) 0%, var(--table-accent-dark) 100%) !important;
    border-color: var(--table-accent-dark) !important;
    box-shadow: 0 2px 8px rgb(99 102 241 / 0.35);
}

.base-table :deep(.dataTables_paginate .paginate_button.disabled),
.base-table :deep(.dataTables_paginate .paginate_button.disabled:hover) {
    opacity: 0.4;
    cursor: default;
    background: #f1f5f9 !important;
    border-color: var(--table-border) !important;
    color: var(--table-muted) !important;
    box-shadow: none;
}

@media (max-width: 640px) {
    .base-table {
        padding: 1rem;
    }

    .base-table :deep(.dataTables_length),
    .base-table :deep(.dataTables_filter) {
        text-align: left;
        margin-bottom: 0.75rem;
    }

    .base-table :deep(.dataTables_filter input) {
        min-width: 100%;
        margin-top: 0.25rem;
    }
}
</style>
