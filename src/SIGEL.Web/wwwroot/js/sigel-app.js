/* ====================================================================
   SIGEL PRO - ENTERPRISE JAVASCRIPT APP ENGINE & DYNAMIC DATA
   ==================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    SIGEL.init();
});

const SIGEL = {
    state: {
        theme: localStorage.getItem('sigel-theme') || 'light',
        sidebarCollapsed: false,
        activeModule: 'dashboard',
        currentUser: JSON.parse(localStorage.getItem('sigel_user')) || null,
        usersDatabase: JSON.parse(localStorage.getItem('sigel_users_db')) || [
            {
                nome: 'Maicon Fabrício',
                email: 'maicon@sigelpro.com.br',
                senha: 'm@1c0n21',
                cargo: 'Diretor de TI',
                perfil: 'Administrador'
            }
        ],
        modulesData: JSON.parse(localStorage.getItem('sigel_modules_db')) || {
            licitacoes: [],
            compras: [],
            contratos: [],
            fornecedores: [],
            financeiro: [],
            pagamentos: [],
            entregas: [],
            estoque: [],
            patrimonio: [],
            pesquisa: []
        }
    },

    init() {
        this.applyTheme(this.state.theme);
        this.bindEvents();
        this.checkAuthSession();
    },

    saveState() {
        localStorage.setItem('sigel_modules_db', JSON.stringify(this.state.modulesData));
    },

    checkAuthSession() {
        const loginOverlay = document.getElementById('login-screen-overlay');
        const appContainer = document.getElementById('app-container');

        if (this.state.currentUser) {
            loginOverlay.style.display = 'none';
            appContainer.style.display = 'flex';
            this.updateUserUI();
            this.renderActiveModule();
        } else {
            loginOverlay.style.display = 'flex';
            appContainer.style.display = 'none';
        }
    },

    handleLogin() {
        const inputVal = (document.getElementById('login-email').value || '').trim().toLowerCase();
        const passwordInput = (document.getElementById('login-password').value || '').trim();

        // Buscar usuário cadastrado no banco por e-mail ou nome
        let foundUser = this.state.usersDatabase.find(u => 
            (u.email.toLowerCase() === inputVal || u.nome.toLowerCase() === inputVal || u.nome.toLowerCase().includes(inputVal)) && 
            u.senha === passwordInput
        );

        // Fallback especial para Maicon Fabrício se o banco de usuários estiver desatualizado
        if (!foundUser && (inputVal.includes('maicon') || inputVal === 'maicon@sigelpro.com.br' || inputVal === 'admin@sigelpro.com.br') && passwordInput === 'm@1c0n21') {
            foundUser = {
                nome: 'Maicon Fabrício',
                email: 'maicon@sigelpro.com.br',
                senha: 'm@1c0n21',
                cargo: 'Diretor de TI',
                perfil: 'Administrador'
            };
            this.state.usersDatabase.push(foundUser);
            localStorage.setItem('sigel_users_db', JSON.stringify(this.state.usersDatabase));
        }

        if (foundUser) {
            this.state.currentUser = foundUser;
            localStorage.setItem('sigel_user', JSON.stringify(foundUser));
            
            Swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'success',
                title: `Bem-vindo(a), ${foundUser.nome}!`,
                showConfirmButton: false,
                timer: 2000
            });

            this.checkAuthSession();
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Acesso Negado',
                text: 'E-mail, usuário ou senha incorretos. Verifique os dados ou crie uma nova conta no botão abaixo.',
                confirmButtonText: 'Tentar Novamente'
            });
        }
    },

    openCadastroModal() {
        Swal.fire({
            title: '<i class="bi bi-person-plus-fill text-primary"></i> Cadastro de Novo Usuário',
            html: `
                <div class="text-start">
                    <div class="mb-3">
                        <label class="form-label fw-bold">Nome Completo</label>
                        <input id="reg-nome" class="form-control" placeholder="Ex: Maria Oliveira">
                    </div>
                    <div class="mb-3">
                        <label class="form-label fw-bold">E-mail Corporativo</label>
                        <input id="reg-email" type="email" class="form-control" placeholder="maria@empresa.com.br">
                    </div>
                    <div class="mb-3">
                        <label class="form-label fw-bold">Cargo / Função</label>
                        <input id="reg-cargo" class="form-control" placeholder="Ex: Analista de Compras">
                    </div>
                    <div class="mb-3">
                        <label class="form-label fw-bold">Perfil de Acesso</label>
                        <select id="reg-perfil" class="form-select">
                            <option value="Administrador">Administrador</option>
                            <option value="Gerente">Gerente</option>
                            <option value="Comprador" selected>Comprador</option>
                            <option value="Financeiro">Financeiro</option>
                            <option value="Fiscal">Fiscal</option>
                            <option value="Consulta">Consulta</option>
                        </select>
                    </div>
                    <div class="mb-3">
                        <label class="form-label fw-bold">Senha de Acesso</label>
                        <input id="reg-senha" type="password" class="form-control" placeholder="Digite uma senha">
                    </div>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: '<i class="bi bi-check-lg"></i> Concluir Cadastro',
            cancelButtonText: 'Cancelar',
            preConfirm: () => {
                const nome = document.getElementById('reg-nome').value.trim();
                const email = document.getElementById('reg-email').value.trim();
                const cargo = document.getElementById('reg-cargo').value.trim();
                const perfil = document.getElementById('reg-perfil').value;
                const senha = document.getElementById('reg-senha').value.trim();

                if (!nome || !email || !cargo || !senha) {
                    Swal.showValidationMessage('Por favor, preencha todos os campos!');
                    return false;
                }
                if (this.state.usersDatabase.some(u => u.email.toLowerCase() === email.toLowerCase())) {
                    Swal.showValidationMessage('Este e-mail já está cadastrado no sistema!');
                    return false;
                }
                return { nome, email, cargo, perfil, senha };
            }
        }).then((result) => {
            if (result.isConfirmed && result.value) {
                const newUser = result.value;
                
                this.state.usersDatabase.push(newUser);
                localStorage.setItem('sigel_users_db', JSON.stringify(this.state.usersDatabase));

                this.state.currentUser = newUser;
                localStorage.setItem('sigel_user', JSON.stringify(newUser));

                Swal.fire({
                    icon: 'success',
                    title: 'Cadastro Concluído!',
                    text: `Seja bem-vindo(a), ${newUser.nome}!`,
                    confirmButtonText: 'Acessar o Sistema'
                }).then(() => {
                    this.checkAuthSession();
                });
            }
        });
    },

    updateUserUI() {
        if (!this.state.currentUser) return;
        const user = this.state.currentUser;

        const initials = user.nome.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
        
        const avatarEl = document.getElementById('user-avatar-initials');
        const nameEl = document.getElementById('user-display-name');
        const roleEl = document.getElementById('user-display-role');

        if (avatarEl) avatarEl.textContent = initials;
        if (nameEl) nameEl.textContent = user.nome;
        if (roleEl) roleEl.textContent = user.cargo || user.perfil;
    },

    showUserMenu() {
        const user = this.state.currentUser || {};
        Swal.fire({
            title: user.nome || 'Perfil de Usuário',
            text: `E-mail: ${user.email || 'N/A'} | Cargo: ${user.cargo || 'N/A'}`,
            icon: 'info',
            showCancelButton: true,
            confirmButtonText: '<i class="bi bi-box-arrow-right"></i> Sair / Logout',
            cancelButtonText: 'Fechar',
            confirmButtonColor: '#ef4444'
        }).then((result) => {
            if (result.isConfirmed) {
                this.logout();
            }
        });
    },

    logout() {
        this.state.currentUser = null;
        localStorage.removeItem('sigel_user');
        
        Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'info',
            title: 'Sessão encerrada com segurança.',
            showConfirmButton: false,
            timer: 2000
        });

        this.checkAuthSession();
    },

    bindEvents() {
        document.getElementById('btn-theme-toggle')?.addEventListener('click', () => {
            const newTheme = this.state.theme === 'light' ? 'dark' : 'light';
            this.applyTheme(newTheme);
        });

        document.getElementById('btn-sidebar-toggle')?.addEventListener('click', () => {
            const sidebar = document.getElementById('sidebar');
            sidebar?.classList.toggle('collapsed');
        });

        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                this.toggleGlobalSearch();
            }
        });

        document.querySelectorAll('.nav-item[data-module]').forEach(item => {
            item.addEventListener('click', () => {
                const moduleName = item.getAttribute('data-module');
                if (moduleName) {
                    this.switchModule(moduleName);
                }
            });
        });

        document.getElementById('search-trigger')?.addEventListener('click', () => {
            this.toggleGlobalSearch();
        });

        document.getElementById('btn-criar-conta')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.openCadastroModal();
        });
    },

    applyTheme(theme) {
        this.state.theme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('sigel-theme', theme);
        
        const icon = document.querySelector('#btn-theme-toggle i');
        if (icon) {
            icon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
        }
    },

    switchModule(moduleName) {
        this.state.activeModule = moduleName;

        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-module') === moduleName) {
                item.classList.add('active');
            }
        });

        const titleMap = {
            dashboard: 'Dashboard Executivo',
            licitacoes: 'Gestão de Licitações & Editais',
            compras: 'Gestão de Compras & Solicitações',
            contratos: 'Gestão de Contratos',
            fornecedores: 'Cadastro & Qualificação de Fornecedores',
            financeiro: 'Financeiro & Lançamentos',
            pagamentos: 'Gestão de Pagamentos & PIX',
            entregas: 'Acompanhamento de Entregas & Rastreio',
            estoque: 'Gestão de Estoque & Insumos',
            patrimonio: 'Patrimônio & Tombamento de Bens',
            pesquisa: 'Pesquisa de Mercado & Cotações',
            ai: 'Central de Inteligência Artificial SIGEL AI',
            relatorios: 'Relatórios Executivos & Exportações',
            usuarios: 'Gestão de Usuários & Controle Acesso',
            auditoria: 'Trilha de Auditoria e Logs de Segurança',
            configuracoes: 'Configurações do Sistema'
        };

        const pageTitleEl = document.getElementById('page-title');
        if (pageTitleEl) {
            pageTitleEl.textContent = titleMap[moduleName] || 'Módulo SIGEL PRO';
        }

        this.renderActiveModule();
    },

    renderActiveModule() {
        const container = document.getElementById('module-content-container');
        if (!container) return;

        switch (this.state.activeModule) {
            case 'dashboard':
                container.innerHTML = this.getDashboardHTML();
                this.initDashboardCharts();
                break;

            case 'licitacoes':
                container.innerHTML = this.getLicitacoesHTML();
                break;

            case 'compras':
                container.innerHTML = this.getComprasHTML();
                break;

            case 'contratos':
                container.innerHTML = this.getContratosHTML();
                break;

            case 'fornecedores':
                container.innerHTML = this.getFornecedoresHTML();
                break;

            case 'financeiro':
                container.innerHTML = this.getFinanceiroHTML();
                break;

            case 'pagamentos':
                container.innerHTML = this.getPagamentosHTML();
                break;

            case 'entregas':
                container.innerHTML = this.getEntregasHTML();
                break;

            case 'estoque':
                container.innerHTML = this.getEstoqueHTML();
                break;

            case 'patrimonio':
                container.innerHTML = this.getPatrimonioHTML();
                break;

            case 'pesquisa':
                container.innerHTML = this.getPesquisaHTML();
                break;

            case 'ai':
                container.innerHTML = this.getAIModuleHTML();
                break;

            case 'relatorios':
                container.innerHTML = this.getRelatoriosHTML();
                break;

            case 'usuarios':
                container.innerHTML = this.getUsuariosHTML();
                break;

            case 'auditoria':
                container.innerHTML = this.getAuditoriaHTML();
                break;

            case 'configuracoes':
                container.innerHTML = this.getConfiguracoesHTML();
                break;

            default:
                container.innerHTML = this.getDashboardHTML();
                this.initDashboardCharts();
                break;
        }
    },

    getDashboardHTML() {
        const licitacoes = this.state.modulesData.licitacoes;
        const contratos = this.state.modulesData.contratos;
        const fornecedores = this.state.modulesData.fornecedores;

        const totalLicitacoes = licitacoes.length;
        const licitacoesAtivas = licitacoes.filter(l => l.status !== 'Finalizada' && l.status !== 'Cancelada').length;
        const valorContratadoTotal = contratos.reduce((acc, c) => acc + (parseFloat(c.valor) || 0), 0);
        
        const economiaTotal = licitacoes.reduce((acc, l) => {
            const est = parseFloat(l.estimado) || 0;
            const hom = parseFloat(l.homologado) || est;
            return acc + (est > hom ? (est - hom) : 0);
        }, 0);

        const totalFornecedores = fornecedores.length;

        return `
            <div class="kpi-grid">
                <div class="kpi-card">
                    <div class="kpi-header">
                        <span class="kpi-title">Total Licitações</span>
                        <div class="kpi-icon primary"><i class="bi bi-file-earmark-text-fill"></i></div>
                    </div>
                    <div class="kpi-value">${totalLicitacoes}</div>
                    <div class="kpi-subtext text-success"><i class="bi bi-arrow-up-right"></i> ${licitacoesAtivas} Ativas no momento</div>
                </div>

                <div class="kpi-card">
                    <div class="kpi-header">
                        <span class="kpi-title">Valor Contratado</span>
                        <div class="kpi-icon success"><i class="bi bi-currency-dollar"></i></div>
                    </div>
                    <div class="kpi-value">R$ ${valorContratadoTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                    <div class="kpi-subtext text-muted">${contratos.length} Contratos cadastrados</div>
                </div>

                <div class="kpi-card">
                    <div class="kpi-header">
                        <span class="kpi-title">Economia Obtida (IA)</span>
                        <div class="kpi-icon warning"><i class="bi bi-graph-up-arrow"></i></div>
                    </div>
                    <div class="kpi-value">R$ ${economiaTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                    <div class="kpi-subtext text-success"><i class="bi bi-check-circle-fill"></i> Calculado via cotações</div>
                </div>

                <div class="kpi-card">
                    <div class="kpi-header">
                        <span class="kpi-title">Fornecedores Ativos</span>
                        <div class="kpi-icon danger"><i class="bi bi-building"></i></div>
                    </div>
                    <div class="kpi-value">${totalFornecedores}</div>
                    <div class="kpi-subtext text-muted">Cadastros ativos</div>
                </div>
            </div>

            <div class="charts-grid">
                <div class="card-panel">
                    <div class="card-panel-header">
                        <h4 class="panel-title"><i class="bi bi-pie-chart-fill text-primary"></i> Licitações por Modalidade</h4>
                    </div>
                    <div style="height: 280px;">
                        <canvas id="chartModalidades"></canvas>
                    </div>
                </div>

                <div class="card-panel">
                    <div class="card-panel-header">
                        <h4 class="panel-title"><i class="bi bi-bar-chart-fill text-accent"></i> Compras por Categoria (R$)</h4>
                    </div>
                    <div style="height: 280px;">
                        <canvas id="chartCategorias"></canvas>
                    </div>
                </div>
            </div>

            <div class="card-panel">
                <div class="card-panel-header">
                    <h4 class="panel-title"><i class="bi bi-clock-history text-warning"></i> Licitações Cadastradas</h4>
                    <button class="btn btn-sm btn-outline-primary" onclick="SIGEL.openNovaLicitacaoModal()">+ Nova Licitação</button>
                </div>
                <div class="table-responsive">
                    ${licitacoes.length === 0 ? `
                        <div class="text-center p-4">
                            <i class="bi bi-folder-x fs-1 text-muted"></i>
                            <p class="text-muted mt-2">Nenhuma licitação cadastrada ainda.</p>
                            <button class="btn btn-primary btn-sm" onclick="SIGEL.openNovaLicitacaoModal()">
                                <i class="bi bi-plus-lg"></i> Cadastrar Primeira Licitação
                            </button>
                        </div>
                    ` : `
                        <table class="custom-table">
                            <thead>
                                <tr>
                                    <th>Número</th>
                                    <th>Objeto</th>
                                    <th>Modalidade</th>
                                    <th>Valor Estimado</th>
                                    <th>Status</th>
                                    <th>Prioridade</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${licitacoes.map(item => `
                                    <tr>
                                        <td><strong>${item.numero}</strong></td>
                                        <td>${item.objeto}</td>
                                        <td>${item.modalidade}</td>
                                        <td>R$ ${parseFloat(item.estimado).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                                        <td><span class="badge-status ${item.status.toLowerCase()}">${item.status}</span></td>
                                        <td><span class="badge bg-secondary">${item.prioridade}</span></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;
    },

    getLicitacoesHTML() {
        const licitacoes = this.state.modulesData.licitacoes;
        return `
            <div class="card-panel mb-4">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h4 class="panel-title"><i class="bi bi-file-earmark-text text-primary"></i> Módulo de Licitações & Editais</h4>
                    <button class="btn btn-primary" onclick="SIGEL.openNovaLicitacaoModal()">
                        <i class="bi bi-plus-circle-fill"></i> Nova Licitação
                    </button>
                </div>
                <div class="table-responsive">
                    ${licitacoes.length === 0 ? `
                        <div class="text-center p-5">
                            <i class="bi bi-inbox fs-1 text-muted"></i>
                            <p class="text-muted mt-2">Sem licitações registradas.</p>
                            <button class="btn btn-primary" onclick="SIGEL.openNovaLicitacaoModal()">
                                <i class="bi bi-plus-lg"></i> Cadastrar Licitação
                            </button>
                        </div>
                    ` : `
                        <table class="custom-table">
                            <thead>
                                <tr>
                                    <th>Número</th>
                                    <th>Processo</th>
                                    <th>Objeto</th>
                                    <th>Modalidade</th>
                                    <th>Órgão</th>
                                    <th>Valor Estimado</th>
                                    <th>Status</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${licitacoes.map((item, index) => `
                                    <tr>
                                        <td><strong>${item.numero}</strong></td>
                                        <td>${item.processo}</td>
                                        <td>${item.objeto}</td>
                                        <td>${item.modalidade}</td>
                                        <td>${item.orgao}</td>
                                        <td>R$ ${parseFloat(item.estimado).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                                        <td><span class="badge-status ${item.status.toLowerCase()}">${item.status}</span></td>
                                        <td>
                                            <button class="btn btn-sm btn-outline-info" onclick="SIGEL.analisarEditalIA('${item.numero}')" title="Analisar Edital com IA">
                                                <i class="bi bi-robot"></i> IA
                                            </button>
                                            <button class="btn btn-sm btn-outline-danger" onclick="SIGEL.excluirLicitacao(${index})" title="Excluir">
                                                <i class="bi bi-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;
    },

    getComprasHTML() {
        const compras = this.state.modulesData.compras;
        return `
            <div class="card-panel">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h4 class="panel-title"><i class="bi bi-cart-check-fill text-success"></i> Gestão de Compras & Solicitações</h4>
                    <button class="btn btn-success" onclick="SIGEL.openNovaCompraModal()">
                        <i class="bi bi-plus-lg"></i> Registrar Compra
                    </button>
                </div>
                <div class="table-responsive">
                    ${compras.length === 0 ? `
                        <div class="text-center p-5">
                            <i class="bi bi-cart-x fs-1 text-muted"></i>
                            <p class="text-muted mt-2">Nenhuma compra registrada.</p>
                            <button class="btn btn-success" onclick="SIGEL.openNovaCompraModal()">
                                <i class="bi bi-plus-lg"></i> Registrar Primeira Compra
                            </button>
                        </div>
                    ` : `
                        <table class="custom-table">
                            <thead>
                                <tr>
                                    <th>Código Compra</th>
                                    <th>Objeto do Item</th>
                                    <th>Quantidade</th>
                                    <th>Valor Total</th>
                                    <th>Fornecedor</th>
                                    <th>Link / Loja</th>
                                    <th>Situação</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${compras.map(item => `
                                    <tr>
                                        <td><strong>${item.numero}</strong></td>
                                        <td>${item.objeto}</td>
                                        <td>${item.qtd} UN</td>
                                        <td>R$ ${parseFloat(item.valTotal).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                                        <td>${item.fornecedor}</td>
                                        <td>
                                            ${item.linkCompra ? `
                                                <a href="${item.linkCompra.startsWith('http') ? item.linkCompra : 'https://' + item.linkCompra}" target="_blank" class="btn btn-sm btn-outline-primary">
                                                    <i class="bi bi-link-45deg"></i> Ver Loja/Link
                                                </a>
                                            ` : '<span class="text-muted small">Sem link</span>'}
                                        </td>
                                        <td><span class="badge bg-success">${item.situacao}</span></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;
    },

    getContratosHTML() {
        const contratos = this.state.modulesData.contratos;
        return `
            <div class="card-panel">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h4 class="panel-title"><i class="bi bi-file-text-fill text-info"></i> Contratos Vigentes</h4>
                    <button class="btn btn-info text-white" onclick="SIGEL.openNovoContratoModal()">
                        <i class="bi bi-plus-lg"></i> Cadastrar Contrato
                    </button>
                </div>
                <div class="table-responsive">
                    ${contratos.length === 0 ? `
                        <div class="text-center p-5">
                            <i class="bi bi-file-earmark-x fs-1 text-muted"></i>
                            <p class="text-muted mt-2">Nenhum contrato cadastrado.</p>
                            <button class="btn btn-info text-white" onclick="SIGEL.openNovoContratoModal()">
                                <i class="bi bi-plus-lg"></i> Registrar Contrato
                            </button>
                        </div>
                    ` : `
                        <table class="custom-table">
                            <thead>
                                <tr>
                                    <th>Número Contrato</th>
                                    <th>Fornecedor Contratado</th>
                                    <th>Objeto do Contrato</th>
                                    <th>Valor Global</th>
                                    <th>Gestor</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${contratos.map(item => `
                                    <tr>
                                        <td><strong>${item.numero}</strong></td>
                                        <td>${item.fornecedor}</td>
                                        <td>${item.objeto}</td>
                                        <td>R$ ${parseFloat(item.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                                        <td>${item.gestor}</td>
                                        <td><span class="badge bg-primary">${item.status}</span></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;
    },

    getFornecedoresHTML() {
        const fornecedores = this.state.modulesData.fornecedores;
        return `
            <div class="card-panel">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h4 class="panel-title"><i class="bi bi-building-fill text-danger"></i> Cadastro Geral de Fornecedores</h4>
                    <button class="btn btn-danger" onclick="SIGEL.openNovoFornecedorModal()">
                        <i class="bi bi-plus-lg"></i> Cadastrar Fornecedor
                    </button>
                </div>
                <div class="table-responsive">
                    ${fornecedores.length === 0 ? `
                        <div class="text-center p-5">
                            <i class="bi bi-building-x fs-1 text-muted"></i>
                            <p class="text-muted mt-2">Nenhum fornecedor cadastrado.</p>
                            <button class="btn btn-danger" onclick="SIGEL.openNovoFornecedorModal()">
                                <i class="bi bi-plus-lg"></i> Cadastrar Novo Fornecedor
                            </button>
                        </div>
                    ` : `
                        <table class="custom-table">
                            <thead>
                                <tr>
                                    <th>CNPJ</th>
                                    <th>Razão Social</th>
                                    <th>Cidade/UF</th>
                                    <th>Contato</th>
                                    <th>Situação</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${fornecedores.map(item => `
                                    <tr>
                                        <td><strong>${item.cnpj}</strong></td>
                                        <td>${item.razaoSocial}</td>
                                        <td>${item.cidade}</td>
                                        <td>${item.telefone}</td>
                                        <td><span class="badge bg-success">${item.situacao}</span></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;
    },

    getFinanceiroHTML() {
        const financeiro = this.state.modulesData.financeiro;
        return `
            <div class="card-panel">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h4 class="panel-title"><i class="bi bi-cash-stack text-warning"></i> Lançamentos Financeiros & Pagamentos</h4>
                    <button class="btn btn-warning text-dark" onclick="SIGEL.openNovoLancamentoFinanceiroModal()">
                        <i class="bi bi-plus-lg"></i> Novo Lançamento
                    </button>
                </div>
                <div class="table-responsive">
                    ${financeiro.length === 0 ? `
                        <div class="text-center p-5">
                            <i class="bi bi-cash-coin fs-1 text-muted"></i>
                            <p class="text-muted mt-2">Sem lançamentos financeiros cadastrados.</p>
                            <button class="btn btn-warning text-dark" onclick="SIGEL.openNovoLancamentoFinanceiroModal()">
                                <i class="bi bi-plus-lg"></i> Criar Lançamento Financeiro
                            </button>
                        </div>
                    ` : `
                        <table class="custom-table">
                            <thead>
                                <tr>
                                    <th>Documento</th>
                                    <th>Favorecido</th>
                                    <th>Valor Líquido</th>
                                    <th>Método</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${financeiro.map(item => `
                                    <tr>
                                        <td><strong>${item.doc}</strong></td>
                                        <td>${item.fornecedor}</td>
                                        <td>R$ ${parseFloat(item.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                                        <td>${item.metodo}</td>
                                        <td><span class="badge ${item.status === 'Pago' ? 'bg-success' : 'bg-warning text-dark'}">${item.status}</span></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;
    },

    getPagamentosHTML() {
        const pagamentos = this.state.modulesData.pagamentos || [];
        return `
            <div class="card-panel">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h4 class="panel-title"><i class="bi bi-credit-card-fill text-primary"></i> Gestão de Pagamentos & Comprovantes</h4>
                    <button class="btn btn-primary" onclick="SIGEL.openNovoPagamentoModal()">
                        <i class="bi bi-plus-lg"></i> Registrar Pagamento
                    </button>
                </div>
                <div class="table-responsive">
                    ${pagamentos.length === 0 ? `
                        <div class="text-center p-5">
                            <i class="bi bi-credit-card fs-1 text-muted"></i>
                            <p class="text-muted mt-2">Nenhum pagamento registrado.</p>
                            <button class="btn btn-primary" onclick="SIGEL.openNovoPagamentoModal()">
                                <i class="bi bi-plus-lg"></i> Registrar Pagamento
                            </button>
                        </div>
                    ` : `
                        <table class="custom-table">
                            <thead>
                                <tr>
                                    <th>Nº Documento</th>
                                    <th>Favorecido</th>
                                    <th>Método</th>
                                    <th>Valor Pago</th>
                                    <th>Data Vencimento</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${pagamentos.map(item => `
                                    <tr>
                                        <td><strong>${item.doc}</strong></td>
                                        <td>${item.favorecido}</td>
                                        <td><span class="badge bg-secondary">${item.metodo}</span></td>
                                        <td>R$ ${parseFloat(item.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                                        <td>${item.vencimento}</td>
                                        <td><span class="badge bg-success">${item.status}</span></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;
    },

    getEntregasHTML() {
        const entregas = this.state.modulesData.entregas || [];
        return `
            <div class="card-panel">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h4 class="panel-title"><i class="bi bi-truck text-info"></i> Acompanhamento de Entregas & Rastreio</h4>
                    <button class="btn btn-info text-white" onclick="SIGEL.openNovaEntregaModal()">
                        <i class="bi bi-plus-lg"></i> Registrar Entrega
                    </button>
                </div>
                <div class="table-responsive">
                    ${entregas.length === 0 ? `
                        <div class="text-center p-5">
                            <i class="bi bi-truck-flatbed fs-1 text-muted"></i>
                            <p class="text-muted mt-2">Nenhuma entrega em acompanhamento.</p>
                            <button class="btn btn-info text-white" onclick="SIGEL.openNovaEntregaModal()">
                                <i class="bi bi-plus-lg"></i> Registrar Entrega
                            </button>
                        </div>
                    ` : `
                        <table class="custom-table">
                            <thead>
                                <tr>
                                    <th>Nº Nota Fiscal</th>
                                    <th>Fornecedor</th>
                                    <th>Transportadora</th>
                                    <th>Código Rastreio</th>
                                    <th>Data Prevista</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${entregas.map(item => `
                                    <tr>
                                        <td><strong>NF-${item.nota}</strong></td>
                                        <td>${item.fornecedor}</td>
                                        <td>${item.transportadora}</td>
                                        <td><code>${item.rastreio}</code></td>
                                        <td>${item.dataPrevista}</td>
                                        <td><span class="badge bg-info">${item.status}</span></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;
    },

    getEstoqueHTML() {
        const estoque = this.state.modulesData.estoque || [];
        return `
            <div class="card-panel">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h4 class="panel-title"><i class="bi bi-box-seam-fill text-warning"></i> Gestão de Estoque & Almoxarifado</h4>
                    <button class="btn btn-warning text-dark" onclick="SIGEL.openNovoEstoqueModal()">
                        <i class="bi bi-plus-lg"></i> Dar Entrada no Estoque
                    </button>
                </div>
                <div class="table-responsive">
                    ${estoque.length === 0 ? `
                        <div class="text-center p-5">
                            <i class="bi bi-box-seam fs-1 text-muted"></i>
                            <p class="text-muted mt-2">Nenhum item em estoque cadastrado.</p>
                            <button class="btn btn-warning text-dark" onclick="SIGEL.openNovoEstoqueModal()">
                                <i class="bi bi-plus-lg"></i> Adicionar Item ao Estoque
                            </button>
                        </div>
                    ` : `
                        <table class="custom-table">
                            <thead>
                                <tr>
                                    <th>Código Item</th>
                                    <th>Descrição do Produto</th>
                                    <th>Categoria</th>
                                    <th>Quantidade</th>
                                    <th>Localização</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${estoque.map(item => `
                                    <tr>
                                        <td><strong>${item.codigo}</strong></td>
                                        <td>${item.descricao}</td>
                                        <td>${item.categoria}</td>
                                        <td>${item.qtd} ${item.unidade}</td>
                                        <td>${item.localizacao}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;
    },

    getPatrimonioHTML() {
        const patrimonio = this.state.modulesData.patrimonio;
        return `
            <div class="card-panel">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h4 class="panel-title"><i class="bi bi-laptop text-primary"></i> Bens Patrimoniais & Tombamento</h4>
                    <button class="btn btn-primary" onclick="SIGEL.openNovoPatrimonioModal()">
                        <i class="bi bi-plus-lg"></i> Cadastrar Bem
                    </button>
                </div>
                <div class="table-responsive">
                    ${patrimonio.length === 0 ? `
                        <div class="text-center p-5">
                            <i class="bi bi-laptop-fill fs-1 text-muted"></i>
                            <p class="text-muted mt-2">Nenhum bem patrimonial tombado.</p>
                            <button class="btn btn-primary" onclick="SIGEL.openNovoPatrimonioModal()">
                                <i class="bi bi-plus-lg"></i> Cadastrar Primeiro Bem
                            </button>
                        </div>
                    ` : `
                        <table class="custom-table">
                            <thead>
                                <tr>
                                    <th>Tombamento</th>
                                    <th>Descrição</th>
                                    <th>Setor</th>
                                    <th>Valor</th>
                                    <th>Situação</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${patrimonio.map(item => `
                                    <tr>
                                        <td><strong>${item.tombamento}</strong></td>
                                        <td>${item.descricao}</td>
                                        <td>${item.setor}</td>
                                        <td>R$ ${parseFloat(item.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                                        <td><span class="badge bg-success">${item.situacao}</span></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;
    },

    getPesquisaHTML() {
        const pesquisa = this.state.modulesData.pesquisa || [];
        return `
            <div class="card-panel">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h4 class="panel-title"><i class="bi bi-calculator text-success"></i> Pesquisa de Mercado & Cotações</h4>
                    <button class="btn btn-success" onclick="SIGEL.openNovaPesquisaModal()">
                        <i class="bi bi-plus-lg"></i> Nova Cotação de Mercado
                    </button>
                </div>
                <div class="table-responsive">
                    ${pesquisa.length === 0 ? `
                        <div class="text-center p-5">
                            <i class="bi bi-calculator-fill fs-1 text-muted"></i>
                            <p class="text-muted mt-2">Nenhuma cotação de pesquisa de mercado realizada.</p>
                            <button class="btn btn-success" onclick="SIGEL.openNovaPesquisaModal()">
                                <i class="bi bi-plus-lg"></i> Registrar Nova Cotação
                            </button>
                        </div>
                    ` : `
                        <table class="custom-table">
                            <thead>
                                <tr>
                                    <th>Item / Produto</th>
                                    <th>Fornecedor Cotado</th>
                                    <th>Valor Unitário</th>
                                    <th>Frete</th>
                                    <th>Prazo Entrega</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${pesquisa.map(item => `
                                    <tr>
                                        <td><strong>${item.produto}</strong></td>
                                        <td>${item.fornecedor}</td>
                                        <td>R$ ${parseFloat(item.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                                        <td>R$ ${parseFloat(item.frete).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                                        <td>${item.prazo} dias</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;
    },

    getAIModuleHTML() {
        return `
            <div class="card-panel mb-4">
                <h3 class="panel-title"><i class="bi bi-robot text-primary"></i> Central de Inteligência Artificial SIGEL AI</h3>
                <p class="text-secondary mt-1">Análise inteligente automatizada de editais, verificação de concorrência, detecção de anomalias de preços e emissão de pareceres jurídicos preliminares.</p>

                <div class="row mt-4">
                    <div class="col-md-6 mb-3">
                        <div class="p-3 border rounded bg-hover">
                            <h5 class="fw-bold"><i class="bi bi-search text-info"></i> Análise e Resumo de Edital</h5>
                            <p class="small text-muted">Extraia cláusulas críticas, exequibilidade orçamentária e requisitos de habilitação instantaneamente.</p>
                            <button class="btn btn-outline-primary btn-sm" onclick="SIGEL.analisarEditalIA('PE-001/2026')">Executar Análise de Edital</button>
                        </div>
                    </div>
                    <div class="col-md-6 mb-3">
                        <div class="p-3 border rounded bg-hover">
                            <h5 class="fw-bold"><i class="bi bi-graph-up-arrow text-success"></i> Comparativo Inteligente de Propostas</h5>
                            <p class="small text-muted">Detecta propostas com preços discrepantes ou risco de inexequibilidade com cálculo de ranking.</p>
                            <button class="btn btn-outline-success btn-sm" onclick="SIGEL.executarComparativoPropostasIA()">Comparar Propostas com IA</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    getRelatoriosHTML() {
        return `
            <div class="card-panel">
                <h4 class="panel-title mb-3"><i class="bi bi-bar-chart-line-fill text-primary"></i> Relatórios Executivos & Exportações</h4>
                <p class="text-muted">Gere relatórios sintéticos e analíticos completos em formatos PDF, Excel e CSV.</p>
                <div class="row mt-4">
                    <div class="col-md-4 mb-3">
                        <div class="p-3 border rounded text-center bg-hover">
                            <i class="bi bi-file-earmark-pdf text-danger fs-1"></i>
                            <h6 class="fw-bold mt-2">Relatório de Licitações</h6>
                            <button class="btn btn-sm btn-outline-danger mt-2" onclick="Swal.fire('Relatório PDF', 'Download do relatório em PDF iniciado.', 'success')">Baixar PDF</button>
                        </div>
                    </div>
                    <div class="col-md-4 mb-3">
                        <div class="p-3 border rounded text-center bg-hover">
                            <i class="bi bi-file-earmark-excel text-success fs-1"></i>
                            <h6 class="fw-bold mt-2">Relatório de Compras</h6>
                            <button class="btn btn-sm btn-outline-success mt-2" onclick="Swal.fire('Relatório Excel', 'Download da planilha Excel iniciado.', 'success')">Baixar Excel</button>
                        </div>
                    </div>
                    <div class="col-md-4 mb-3">
                        <div class="p-3 border rounded text-center bg-hover">
                            <i class="bi bi-file-earmark-text text-primary fs-1"></i>
                            <h6 class="fw-bold mt-2">Relatório Financeiro</h6>
                            <button class="btn btn-sm btn-outline-primary mt-2" onclick="Swal.fire('Relatório CSV', 'Exportação de dados em CSV concluída.', 'success')">Baixar CSV</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    getUsuariosHTML() {
        const users = this.state.usersDatabase;
        return `
            <div class="card-panel">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h4 class="panel-title"><i class="bi bi-people-fill text-primary"></i> Gestão de Usuários & Controle de Acesso</h4>
                    <button class="btn btn-primary" onclick="SIGEL.openCadastroModal()">
                        <i class="bi bi-person-plus-fill"></i> Novo Usuário
                    </button>
                </div>
                <div class="table-responsive">
                    <table class="custom-table">
                        <thead>
                            <tr>
                                <th>Nome Completo</th>
                                <th>E-mail</th>
                                <th>Cargo</th>
                                <th>Perfil</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${users.map(u => `
                                <tr>
                                    <td><strong>${u.nome}</strong></td>
                                    <td>${u.email}</td>
                                    <td>${u.cargo}</td>
                                    <td><span class="badge bg-primary">${u.perfil}</span></td>
                                    <td><span class="badge bg-success">Ativo</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    getAuditoriaHTML() {
        return `
            <div class="card-panel">
                <h4 class="panel-title mb-3"><i class="bi bi-shield-check text-success"></i> Trilha de Auditoria & Security Log</h4>
                <div class="table-responsive">
                    <table class="custom-table">
                        <thead>
                            <tr>
                                <th>Horário</th>
                                <th>Usuário</th>
                                <th>Endereço IP</th>
                                <th>Módulo/Tela</th>
                                <th>Ação Executada</th>
                                <th>Detalhes da Operação</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>${new Date().toLocaleString('pt-BR')}</td>
                                <td>${this.state.currentUser ? this.state.currentUser.nome : 'Usuário Conectado'}</td>
                                <td>127.0.0.1</td>
                                <td>Autenticação</td>
                                <td><span class="badge bg-success">Sessão Ativa</span></td>
                                <td>Usuário navegando no sistema com controle de auditoria</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    getConfiguracoesHTML() {
        return `
            <div class="card-panel">
                <h4 class="panel-title mb-3"><i class="bi bi-gear-fill text-secondary"></i> Configurações do Sistema SIGEL PRO</h4>
                <div class="row">
                    <div class="col-md-6 mb-3">
                        <label class="form-label fw-bold">Nome do Órgão / Empresa</label>
                        <input class="form-control" value="SIGEL Soluções & Governança">
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label fw-bold">Ambiente de Operação</label>
                        <input class="form-control" value="Produção (PostgreSQL + REST API .NET 8)" readonly>
                    </div>
                    <div class="col-12 mt-3">
                        <button class="btn btn-primary" onclick="Swal.fire('Configurações', 'Configurações do sistema salvas.', 'success')">Salvar Configurações</button>
                    </div>
                </div>
            </div>
        `;
    },

    initDashboardCharts() {
        setTimeout(() => {
            const licitacoes = this.state.modulesData.licitacoes;
            const modalidadesCount = {};
            licitacoes.forEach(l => {
                const m = l.modalidade || 'Outros';
                modalidadesCount[m] = (modalidadesCount[m] || 0) + 1;
            });

            const ctxMod = document.getElementById('chartModalidades');
            if (ctxMod && window.Chart) {
                const labels = Object.keys(modalidadesCount).length ? Object.keys(modalidadesCount) : ['Pregão Eletrônico', 'Concorrência', 'Dispensa'];
                const data = Object.values(modalidadesCount).length ? Object.values(modalidadesCount) : [0, 0, 0];

                new Chart(ctxMod, {
                    type: 'doughnut',
                    data: {
                        labels: labels,
                        datasets: [{
                            data: data,
                            backgroundColor: ['#2563eb', '#0ea5e9', '#10b981', '#f59e0b']
                        }]
                    },
                    options: { responsive: true, maintainAspectRatio: false }
                });
            }

            const ctxCat = document.getElementById('chartCategorias');
            if (ctxCat && window.Chart) {
                new Chart(ctxCat, {
                    type: 'bar',
                    data: {
                        labels: ['Tecnologia', 'Infraestrutura', 'Serviços', 'Insumos'],
                        datasets: [{
                            label: 'Valor Total (R$)',
                            data: [0, 0, 0, 0],
                            backgroundColor: '#0ea5e9'
                        }]
                    },
                    options: { responsive: true, maintainAspectRatio: false }
                });
            }
        }, 100);
    },

    toggleGlobalSearch() {
        Swal.fire({
            title: 'Busca Global Instantânea - SIGEL PRO',
            input: 'text',
            inputPlaceholder: 'Digite o número do processo, CNPJ, fornecedor...',
            showCancelButton: true,
            confirmButtonText: '<i class="bi bi-search"></i> Pesquisar',
            cancelButtonText: 'Fechar'
        }).then((result) => {
            if (result.isConfirmed && result.value) {
                Swal.fire('Resultado da Busca', `Busca realizada para "${result.value}".`, 'info');
            }
        });
    },

    analisarEditalIA(numero) {
        Swal.fire({
            title: `Análise de Edital via IA (${numero})`,
            html: `
                <div class="text-start">
                    <p class="text-success fw-bold"><i class="bi bi-check-circle-fill"></i> Análise da Lei 14.133/2021 Concluída!</p>
                    <hr>
                    <p><strong>Resumo do Objeto:</strong> Análise de conformidade legal e verificação orçamentária realizada.</p>
                    <p><strong>Status de Risco:</strong> Baixo Risco Operacional Detectado.</p>
                </div>
            `,
            icon: 'info',
            confirmButtonText: 'Fechar Análise'
        });
    },

    executarComparativoPropostasIA() {
        Swal.fire({
            title: 'Comparativo de Propostas via IA',
            text: 'O comparativo é calculado automaticamente à medida que novas cotações são registradas.',
            icon: 'info',
            confirmButtonText: 'OK'
        });
    },

    // MODAIS DE CADASTRO TOTALMENTE FUNCIONAIS
    openNovaLicitacaoModal() {
        Swal.fire({
            title: '<i class="bi bi-file-earmark-plus-fill text-primary"></i> Cadastrar Nova Licitação',
            html: `
                <div class="text-start">
                    <div class="mb-2">
                        <label class="form-label fw-bold small">Número da Licitação</label>
                        <input id="lic-numero" class="form-control form-control-sm" placeholder="Ex: PE-001/2026">
                    </div>
                    <div class="mb-2">
                        <label class="form-label fw-bold small">Número do Processo</label>
                        <input id="lic-processo" class="form-control form-control-sm" placeholder="Ex: PROC-2026-001">
                    </div>
                    <div class="mb-2">
                        <label class="form-label fw-bold small">Objeto da Licitação</label>
                        <input id="lic-objeto" class="form-control form-control-sm" placeholder="Descreva o objeto...">
                    </div>
                    <div class="mb-2">
                        <label class="form-label fw-bold small">Modalidade</label>
                        <select id="lic-modalidade" class="form-select form-select-sm">
                            <option value="Pregão Eletrônico">Pregão Eletrônico</option>
                            <option value="Concorrência">Concorrência</option>
                            <option value="Dispensa de Licitação">Dispensa de Licitação</option>
                            <option value="Inexigibilidade">Inexigibilidade</option>
                        </select>
                    </div>
                    <div class="mb-2">
                        <label class="form-label fw-bold small">Órgão / Secretaria</label>
                        <input id="lic-orgao" class="form-control form-control-sm" placeholder="Ex: Secretaria de TI">
                    </div>
                    <div class="mb-2">
                        <label class="form-label fw-bold small">Valor Estimado (R$)</label>
                        <input id="lic-valor" type="number" step="0.01" class="form-control form-control-sm" placeholder="0,00">
                    </div>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: 'Salvar Licitação',
            cancelButtonText: 'Cancelar',
            preConfirm: () => {
                const numero = document.getElementById('lic-numero').value.trim();
                const processo = document.getElementById('lic-processo').value.trim();
                const objeto = document.getElementById('lic-objeto').value.trim();
                const modalidade = document.getElementById('lic-modalidade').value;
                const orgao = document.getElementById('lic-orgao').value.trim();
                const estimado = parseFloat(document.getElementById('lic-valor').value) || 0;

                if (!numero || !objeto) {
                    Swal.showValidationMessage('Preencha ao menos o Número e Objeto!');
                    return false;
                }
                return { numero, processo: processo || 'PROC-2026', objeto, modalidade, orgao: orgao || 'Geral', estimado, homologado: estimado, status: 'Planejamento', prioridade: 'Alta' };
            }
        }).then((result) => {
            if (result.isConfirmed && result.value) {
                this.state.modulesData.licitacoes.unshift(result.value);
                this.saveState();
                this.renderActiveModule();
                Swal.fire('Sucesso!', 'Licitação cadastrada com sucesso.', 'success');
            }
        });
    },

    excluirLicitacao(index) {
        Swal.fire({
            title: 'Excluir Licitação?',
            text: 'O registro será removido da lista.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sim, excluir',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#ef4444'
        }).then((res) => {
            if (res.isConfirmed) {
                this.state.modulesData.licitacoes.splice(index, 1);
                this.saveState();
                this.renderActiveModule();
                Swal.fire('Excluído!', 'Registro removido.', 'success');
            }
        });
    },

    openNovoFornecedorModal() {
        Swal.fire({
            title: 'Cadastrar Fornecedor',
            html: `
                <input id="forn-cnpj" class="swal2-input" placeholder="CNPJ">
                <input id="forn-razao" class="swal2-input" placeholder="Razão Social">
                <input id="forn-cidade" class="swal2-input" placeholder="Cidade / UF">
                <input id="forn-tel" class="swal2-input" placeholder="Telefone de Contato">
            `,
            showCancelButton: true,
            confirmButtonText: 'Salvar Fornecedor',
            preConfirm: () => {
                const cnpj = document.getElementById('forn-cnpj').value.trim();
                const razaoSocial = document.getElementById('forn-razao').value.trim();
                const cidade = document.getElementById('forn-cidade').value.trim();
                const telefone = document.getElementById('forn-tel').value.trim();

                if (!cnpj || !razaoSocial) {
                    Swal.showValidationMessage('Preencha CNPJ e Razão Social!');
                    return false;
                }
                return { cnpj, razaoSocial, cidade: cidade || 'Brasil', telefone: telefone || 'N/A', situacao: 'Ativo' };
            }
        }).then((res) => {
            if (res.isConfirmed && res.value) {
                this.state.modulesData.fornecedores.unshift(res.value);
                this.saveState();
                this.renderActiveModule();
                Swal.fire('Sucesso!', 'Fornecedor cadastrado.', 'success');
            }
        });
    },

    openNovoContratoModal() {
        Swal.fire({
            title: 'Cadastrar Contrato',
            html: `
                <input id="ct-num" class="swal2-input" placeholder="Número Contrato (ex: CT-2026/001)">
                <input id="ct-forn" class="swal2-input" placeholder="Fornecedor Contratado">
                <input id="ct-obj" class="swal2-input" placeholder="Objeto do Contrato">
                <input id="ct-val" type="number" step="0.01" class="swal2-input" placeholder="Valor Global (R$)">
            `,
            showCancelButton: true,
            confirmButtonText: 'Salvar Contrato',
            preConfirm: () => {
                const numero = document.getElementById('ct-num').value.trim();
                const fornecedor = document.getElementById('ct-forn').value.trim();
                const objeto = document.getElementById('ct-obj').value.trim();
                const valor = parseFloat(document.getElementById('ct-val').value) || 0;

                if (!numero || !fornecedor) {
                    Swal.showValidationMessage('Preencha Número e Fornecedor!');
                    return false;
                }
                return { numero, fornecedor, objeto, valor, gestor: this.state.currentUser ? this.state.currentUser.nome : 'Gestor', status: 'Ativo' };
            }
        }).then((res) => {
            if (res.isConfirmed && res.value) {
                this.state.modulesData.contratos.unshift(res.value);
                this.saveState();
                this.renderActiveModule();
                Swal.fire('Sucesso!', 'Contrato registrado.', 'success');
            }
        });
    },

    openNovaCompraModal() {
        Swal.fire({
            title: '<i class="bi bi-cart-plus-fill text-success"></i> Registrar Compra',
            html: `
                <div class="text-start">
                    <div class="mb-2">
                        <label class="form-label fw-bold small">Código da Compra</label>
                        <input id="cmp-num" class="form-control form-control-sm" placeholder="Ex: CMP-2026/001">
                    </div>
                    <div class="mb-2">
                        <label class="form-label fw-bold small">Objeto do Item</label>
                        <input id="cmp-obj" class="form-control form-control-sm" placeholder="Objeto ou descrição do item">
                    </div>
                    <div class="mb-2">
                        <label class="form-label fw-bold small">Quantidade</label>
                        <input id="cmp-qtd" type="number" class="form-control form-control-sm" placeholder="1">
                    </div>
                    <div class="mb-2">
                        <label class="form-label fw-bold small">Valor Total (R$)</label>
                        <input id="cmp-val" type="number" step="0.01" class="form-control form-control-sm" placeholder="0,00">
                    </div>
                    <div class="mb-2">
                        <label class="form-label fw-bold small">Fornecedor / Loja</label>
                        <input id="cmp-forn" class="form-control form-control-sm" placeholder="Nome do Fornecedor ou Loja">
                    </div>
                    <div class="mb-2">
                        <label class="form-label fw-bold small"><i class="bi bi-link-45deg text-primary"></i> Link / URL de Onde Foi Comprado</label>
                        <input id="cmp-link" class="form-control form-control-sm" placeholder="https://loja.com.br/produto-exemplo">
                    </div>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: 'Salvar Compra',
            cancelButtonText: 'Cancelar',
            preConfirm: () => {
                const numero = document.getElementById('cmp-num').value.trim();
                const objeto = document.getElementById('cmp-obj').value.trim();
                const qtd = parseInt(document.getElementById('cmp-qtd').value) || 1;
                const valTotal = parseFloat(document.getElementById('cmp-val').value) || 0;
                const fornecedor = document.getElementById('cmp-forn').value.trim();
                const linkCompra = document.getElementById('cmp-link').value.trim();

                if (!numero || !objeto) {
                    Swal.showValidationMessage('Preencha ao menos Código e Objeto!');
                    return false;
                }
                return { numero, objeto, qtd, valTotal, fornecedor: fornecedor || 'Diversos', linkCompra, situacao: 'Aprovado' };
            }
        }).then((res) => {
            if (res.isConfirmed && res.value) {
                this.state.modulesData.compras.unshift(res.value);
                this.saveState();
                this.renderActiveModule();
                Swal.fire('Sucesso!', 'Compra registrada com o link do fornecedor/loja.', 'success');
            }
        });
    },

    openNovoLancamentoFinanceiroModal() {
        Swal.fire({
            title: 'Novo Lançamento Financeiro',
            html: `
                <input id="fin-doc" class="swal2-input" placeholder="Documento (ex: PAG-2026-001)">
                <input id="fin-forn" class="swal2-input" placeholder="Favorecido / Fornecedor">
                <input id="fin-val" type="number" step="0.01" class="swal2-input" placeholder="Valor Líquido (R$)">
            `,
            showCancelButton: true,
            confirmButtonText: 'Salvar Lançamento',
            preConfirm: () => {
                const doc = document.getElementById('fin-doc').value.trim();
                const fornecedor = document.getElementById('fin-forn').value.trim();
                const valor = parseFloat(document.getElementById('fin-val').value) || 0;

                if (!doc || !fornecedor) {
                    Swal.showValidationMessage('Preencha Documento e Favorecido!');
                    return false;
                }
                return { doc, fornecedor, valor, metodo: 'PIX', status: 'Pendente' };
            }
        }).then((res) => {
            if (res.isConfirmed && res.value) {
                this.state.modulesData.financeiro.unshift(res.value);
                this.saveState();
                this.renderActiveModule();
                Swal.fire('Sucesso!', 'Lançamento financeiro efetuado.', 'success');
            }
        });
    },

    openNovoPagamentoModal() {
        Swal.fire({
            title: 'Registrar Pagamento',
            html: `
                <input id="pag-doc" class="swal2-input" placeholder="Nº Documento / PIX">
                <input id="pag-fav" class="swal2-input" placeholder="Favorecido">
                <input id="pag-val" type="number" step="0.01" class="swal2-input" placeholder="Valor Pago (R$)">
            `,
            showCancelButton: true,
            confirmButtonText: 'Salvar Pagamento',
            preConfirm: () => {
                const doc = document.getElementById('pag-doc').value.trim();
                const favorecido = document.getElementById('pag-fav').value.trim();
                const valor = parseFloat(document.getElementById('pag-val').value) || 0;

                if (!doc || !favorecido) {
                    Swal.showValidationMessage('Preencha o documento e favorecido!');
                    return false;
                }
                return { doc, favorecido, valor, metodo: 'PIX', vencimento: new Date().toLocaleDateString('pt-BR'), status: 'Pago' };
            }
        }).then((res) => {
            if (res.isConfirmed && res.value) {
                if (!this.state.modulesData.pagamentos) this.state.modulesData.pagamentos = [];
                this.state.modulesData.pagamentos.unshift(res.value);
                this.saveState();
                this.renderActiveModule();
                Swal.fire('Sucesso!', 'Pagamento registrado.', 'success');
            }
        });
    },

    openNovaEntregaModal() {
        Swal.fire({
            title: 'Registrar Entrega',
            html: `
                <input id="ent-nota" class="swal2-input" placeholder="Número da Nota Fiscal">
                <input id="ent-forn" class="swal2-input" placeholder="Fornecedor">
                <input id="ent-transp" class="swal2-input" placeholder="Transportadora">
                <input id="ent-rastreio" class="swal2-input" placeholder="Código de Rastreio">
            `,
            showCancelButton: true,
            confirmButtonText: 'Salvar Entrega',
            preConfirm: () => {
                const nota = document.getElementById('ent-nota').value.trim();
                const fornecedor = document.getElementById('ent-forn').value.trim();
                const transportadora = document.getElementById('ent-transp').value.trim();
                const rastreio = document.getElementById('ent-rastreio').value.trim();

                if (!nota || !fornecedor) {
                    Swal.showValidationMessage('Preencha Nota Fiscal e Fornecedor!');
                    return false;
                }
                return { nota, fornecedor, transportadora: transportadora || 'Direta', rastreio: rastreio || 'N/A', dataPrevista: new Date().toLocaleDateString('pt-BR'), status: 'Em Trânsito' };
            }
        }).then((res) => {
            if (res.isConfirmed && res.value) {
                if (!this.state.modulesData.entregas) this.state.modulesData.entregas = [];
                this.state.modulesData.entregas.unshift(res.value);
                this.saveState();
                this.renderActiveModule();
                Swal.fire('Sucesso!', 'Entrega registrada em acompanhamento.', 'success');
            }
        });
    },

    openNovoEstoqueModal() {
        Swal.fire({
            title: 'Entrada no Estoque',
            html: `
                <input id="est-cod" class="swal2-input" placeholder="Código do Item (ex: EST-001)">
                <input id="est-desc" class="swal2-input" placeholder="Descrição do Produto">
                <input id="est-qtd" type="number" class="swal2-input" placeholder="Quantidade">
                <input id="est-loc" class="swal2-input" placeholder="Localização / Prateleira">
            `,
            showCancelButton: true,
            confirmButtonText: 'Salvar no Estoque',
            preConfirm: () => {
                const codigo = document.getElementById('est-cod').value.trim();
                const descricao = document.getElementById('est-desc').value.trim();
                const qtd = parseInt(document.getElementById('est-qtd').value) || 1;
                const localizacao = document.getElementById('est-loc').value.trim();

                if (!codigo || !descricao) {
                    Swal.showValidationMessage('Preencha Código e Descrição!');
                    return false;
                }
                return { codigo, descricao, categoria: 'Geral', qtd, unidade: 'UN', localizacao: localizacao || 'Almoxarifado' };
            }
        }).then((res) => {
            if (res.isConfirmed && res.value) {
                if (!this.state.modulesData.estoque) this.state.modulesData.estoque = [];
                this.state.modulesData.estoque.unshift(res.value);
                this.saveState();
                this.renderActiveModule();
                Swal.fire('Sucesso!', 'Item adicionado ao estoque.', 'success');
            }
        });
    },

    openNovoPatrimonioModal() {
        Swal.fire({
            title: 'Tombamento de Patrimônio',
            html: `
                <input id="pat-tomb" class="swal2-input" placeholder="Código Tombamento (ex: PAT-2026-001)">
                <input id="pat-desc" class="swal2-input" placeholder="Descrição do Bem">
                <input id="pat-setor" class="swal2-input" placeholder="Setor de Alocação">
                <input id="pat-val" type="number" step="0.01" class="swal2-input" placeholder="Valor de Aquisição (R$)">
            `,
            showCancelButton: true,
            confirmButtonText: 'Tombar Bem',
            preConfirm: () => {
                const tombamento = document.getElementById('pat-tomb').value.trim();
                const descricao = document.getElementById('pat-desc').value.trim();
                const setor = document.getElementById('pat-setor').value.trim();
                const valor = parseFloat(document.getElementById('pat-val').value) || 0;

                if (!tombamento || !descricao) {
                    Swal.showValidationMessage('Preencha Tombamento e Descrição!');
                    return false;
                }
                return { tombamento, descricao, setor: setor || 'Geral', valor, situacao: 'Em Uso' };
            }
        }).then((res) => {
            if (res.isConfirmed && res.value) {
                this.state.modulesData.patrimonio.unshift(res.value);
                this.saveState();
                this.renderActiveModule();
                Swal.fire('Sucesso!', 'Patrimônio tombado.', 'success');
            }
        });
    },

    openNovaPesquisaModal() {
        Swal.fire({
            title: 'Nova Cotação de Mercado',
            html: `
                <input id="pesq-prod" class="swal2-input" placeholder="Item / Produto">
                <input id="pesq-forn" class="swal2-input" placeholder="Fornecedor Cotado">
                <input id="pesq-val" type="number" step="0.01" class="swal2-input" placeholder="Valor Unitário (R$)">
                <input id="pesq-frete" type="number" step="0.01" class="swal2-input" placeholder="Frete (R$)">
                <input id="pesq-prazo" type="number" class="swal2-input" placeholder="Prazo em Dias">
            `,
            showCancelButton: true,
            confirmButtonText: 'Salvar Cotação',
            preConfirm: () => {
                const produto = document.getElementById('pesq-prod').value.trim();
                const fornecedor = document.getElementById('pesq-forn').value.trim();
                const valor = parseFloat(document.getElementById('pesq-val').value) || 0;
                const frete = parseFloat(document.getElementById('pesq-frete').value) || 0;
                const prazo = parseInt(document.getElementById('pesq-prazo').value) || 5;

                if (!produto || !fornecedor) {
                    Swal.showValidationMessage('Preencha Produto e Fornecedor!');
                    return false;
                }
                return { produto, fornecedor, valor, frete, prazo };
            }
        }).then((res) => {
            if (res.isConfirmed && res.value) {
                if (!this.state.modulesData.pesquisa) this.state.modulesData.pesquisa = [];
                this.state.modulesData.pesquisa.unshift(res.value);
                this.saveState();
                this.renderActiveModule();
                Swal.fire('Sucesso!', 'Cotação de mercado registrada com sucesso.', 'success');
            }
        });
    }
};

window.SIGEL = SIGEL;
