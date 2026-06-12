let usuarios = [
  { id: 1, nome: "João Silva", email: "joao@email.com", senha: "123456", pontos: 250 }
];

let pedidos = [];
let currentUser = null;

export const mockApi = {
  login: async (email, senha) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = usuarios.find(u => u.email === email && u.senha === senha);
        if (user) {
          currentUser = { ...user, senha: undefined };
          localStorage.setItem('user', JSON.stringify(currentUser));
          resolve({ success: true, user: currentUser });
        } else {
          reject({ success: false, message: "E-mail ou senha inválidos" });
        }
      }, 500);
    });
  },

  register: async (nome, email, senha) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const existing = usuarios.find(u => u.email === email);
        if (existing) {
          reject({ success: false, message: "E-mail já cadastrado" });
        } else {
          const newUser = { id: usuarios.length + 1, nome, email, senha, pontos: 100 };
          usuarios.push(newUser);
          resolve({ success: true, user: newUser });
        }
      }, 500);
    });
  },

  logout: () => {
    currentUser = null;
    localStorage.removeItem('user');
    return { success: true };
  },

  getCurrentUser: () => {
    const stored = localStorage.getItem('user');
    if (stored) {
      currentUser = JSON.parse(stored);
      return currentUser;
    }
    return null;
  },

  getProdutos: async (unidadeId = null) => {
    const produtos = [
      { id: 1, nome: "X-BACON", descricao: "Hambúrguer 180g, bacon crocante, queijo mussarela", preco: 29.90, categoria: 1, imagem: "🍔", disponivel: true },
      { id: 2, nome: "X-TUDO", descricao: "Hambúrguer, bacon, ovo, calabresa, queijo, presunto", preco: 39.90, categoria: 1, imagem: "🍔", disponivel: true },
      { id: 3, nome: "X-FRANGO", descricao: "Peito de frango empanado, queijo, alface e tomate", preco: 27.90, categoria: 1, imagem: "🍔", disponivel: true },
      { id: 4, nome: "COCA COLA 2L", descricao: "Refrigerante Coca-Cola 2 litros", preco: 12.00, categoria: 2, imagem: "🥤", disponivel: true },
      { id: 5, nome: "SUCO NATURAL", descricao: "Suco de laranja ou maracujá (500ml)", preco: 8.90, categoria: 2, imagem: "🥤", disponivel: true },
      { id: 6, nome: "PUDIM", descricao: "Pudim de leite condensado com calda", preco: 9.90, categoria: 3, imagem: "🍰", disponivel: true },
      { id: 7, nome: "MILKSHAKE", descricao: "Chocolate, morango ou baunilha", preco: 15.90, categoria: 3, imagem: "🥤", disponivel: true }
    ];
    return new Promise((resolve) => {
      setTimeout(() => resolve(produtos), 300);
    });
  },

  createPedido: async (items, total, formaPagamento, userId = null) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newOrder = {
          id: Date.now(),
          items: [...items],
          total,
          formaPagamento,
          userId,
          status: "recebido",
          data: new Date().toISOString()
        };
        pedidos.push(newOrder);
        
        const pontosGanhos = Math.floor(total);
        if (userId) {
          const user = usuarios.find(u => u.id === userId);
          if (user) {
            user.pontos += pontosGanhos;
            if (currentUser && currentUser.id === userId) currentUser.pontos = user.pontos;
            localStorage.setItem('user', JSON.stringify(currentUser));
          }
        }
        resolve({ success: true, order: newOrder, pontosGanhos });
      }, 1000);
    });
  },

  getPedidoStatus: async (pedidoId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const order = pedidos.find(p => p.id === pedidoId);
        resolve(order || null);
      }, 500);
    });
  },

  aplicarPontos: async (userId, pontosUsar) => {
    return new Promise((resolve, reject) => {
      const user = usuarios.find(u => u.id === userId);
      if (user && user.pontos >= pontosUsar) {
        const desconto = pontosUsar / 10;
        user.pontos -= pontosUsar;
        if (currentUser && currentUser.id === userId) currentUser.pontos = user.pontos;
        localStorage.setItem('user', JSON.stringify(currentUser));
        resolve({ success: true, desconto, pontosRestantes: user.pontos });
      } else {
        reject({ success: false, message: "Pontos insuficientes" });
      }
    });
  },

  processarPagamento: async (dadosPagamento) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (dadosPagamento.numero === '0000') {
          reject({ success: false, message: "Pagamento recusado" });
        } else {
          resolve({ success: true, message: "Pagamento aprovado", transacaoId: "TRANS_" + Date.now() });
        }
      }, 1500);
    });
  }
};