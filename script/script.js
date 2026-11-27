document.addEventListener("DOMContentLoaded", () => {

    const inputBusca = document.querySelector(".pesquisa input");
    const botaoFiltro = document.querySelector(".pesquisa button");

    const produtos = document.querySelectorAll(".produto");
    const categorias = document.querySelectorAll(".categoria");

    const botoesFavorito = document.querySelectorAll(".favorito");
    const botoesAdicionar = document.querySelectorAll(".adicionar");

    const botoesMenu = document.querySelectorAll(".menu-item");

    const botaoNotificacao = document.querySelector(".notificacao");

    const botaoBanner = document.querySelector(".banner-conteudo button");

    const linkCategorias = document.querySelector(
        ".categorias-secao .titulo-secao a"
    );

    const linkProdutos = document.querySelector(
        ".produtos-secao .titulo-secao a"
    );

    const indicadores = document.querySelectorAll(".indicador span");


    /* =====================================================
       CARRINHO
    ===================================================== */

    // Recupera o carrinho salvo no navegador
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];


    function salvarCarrinho() {
        localStorage.setItem(
            "carrinho",
            JSON.stringify(carrinho)
        );
    }


    function quantidadeTotalCarrinho() {

        return carrinho.reduce(
            (total, produto) => {
                return total + produto.quantidade;
            },
            0
        );

    }


    function atualizarCarrinho() {

        const quantidade = quantidadeTotalCarrinho();

        // Procura o link do carrinho
        const menuCarrinho =
            document.querySelector("#nav-carrinho");

        if (!menuCarrinho) return;


        // Procura contador existente
        let contador =
            menuCarrinho.querySelector(".contador-carrinho");


        // Cria o contador caso não exista
        if (!contador) {

            contador = document.createElement("span");

            contador.classList.add(
                "contador-carrinho"
            );

            menuCarrinho.appendChild(contador);

        }


        contador.textContent = quantidade;


        if (quantidade === 0) {

            contador.style.display = "none";

        } else {

            contador.style.display = "flex";

        }

    }


    atualizarCarrinho();


    /* =====================================================
       ADICIONAR AO CARRINHO
    ===================================================== */

    botoesAdicionar.forEach((botao) => {

        botao.addEventListener("click", () => {

            const produto =
                botao.closest(".produto");

            if (!produto) return;


            // Dados do produto
            const nome =
                produto.dataset.nome;

            const preco =
                parseFloat(
                    produto.dataset.preco
                );

            const imagem =
                produto.querySelector("img").src;


            // Verifica se o produto já existe
            const produtoExistente =
                carrinho.find(
                    item => item.nome === nome
                );


            if (produtoExistente) {

                // Se já existe, aumenta a quantidade
                produtoExistente.quantidade++;

            } else {

                // Adiciona produto novo
                carrinho.push({

                    nome: nome,

                    preco: preco,

                    imagem: imagem,

                    quantidade: 1

                });

            }


            // Salva no navegador
            salvarCarrinho();


            // Atualiza contador
            atualizarCarrinho();


            // Feedback visual no botão
            const textoOriginal =
                botao.innerHTML;


            botao.innerHTML = `
                <i class="fa-solid fa-check"></i>
                Adicionado
            `;


            botao.style.background =
                "#1b5e20";


            setTimeout(() => {

                botao.innerHTML =
                    textoOriginal;

                botao.style.background =
                    "";

            }, 1000);

        });

    });


    /* =====================================================
       FAVORITOS
    ===================================================== */

    botoesFavorito.forEach((botao) => {

        botao.addEventListener("click", () => {

            const icone =
                botao.querySelector("i");

            const favoritoAtivo =
                icone.classList.contains(
                    "fa-solid"
                );


            if (favoritoAtivo) {

                icone.classList.remove(
                    "fa-solid"
                );

                icone.classList.add(
                    "fa-regular"
                );

                botao.style.color = "";

            } else {

                icone.classList.remove(
                    "fa-regular"
                );

                icone.classList.add(
                    "fa-solid"
                );

                botao.style.color =
                    "#e53935";

            }

        });

    });


    /* =====================================================
       BUSCA DE PRODUTOS
    ===================================================== */

    inputBusca.addEventListener("input", () => {

        const termo =
            inputBusca.value
                .toLowerCase()
                .trim();


        produtos.forEach((produto) => {

            const nome =
                produto.querySelector("h3")
                    .textContent
                    .toLowerCase();


            const tipo =
                produto.querySelector(".tipo")
                    .textContent
                    .toLowerCase();


            const encontrou =
                nome.includes(termo) ||
                tipo.includes(termo);


            produto.style.display =
                encontrou ? "" : "none";

        });

    });


    /* =====================================================
       BOTÃO DE FILTROS
    ===================================================== */

    botaoFiltro.addEventListener("click", () => {

        const ativo =
            botaoFiltro.classList.toggle(
                "ativo"
            );


        if (ativo) {

            botaoFiltro.style.background =
                "#2e7d32";

            botaoFiltro.style.color =
                "white";


            alert(
                "Filtros ativados.\n\n" +
                "Você pode usar a busca para encontrar seus produtos."
            );

        } else {

            botaoFiltro.style.background =
                "";

            botaoFiltro.style.color =
                "";

        }

    });


    /* =====================================================
       CATEGORIAS
    ===================================================== */

    categorias.forEach((categoria) => {

        categoria.addEventListener("click", () => {

            const nome =
                categoria.querySelector(
                    "span"
                ).textContent;


            inputBusca.value = nome;


            inputBusca.dispatchEvent(
                new Event("input")
            );


            document.querySelector(
                ".produtos-secao"
            ).scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        });

    });


    /* =====================================================
       VER TODAS AS CATEGORIAS
    ===================================================== */

    linkCategorias.addEventListener(
        "click",
        (evento) => {

            evento.preventDefault();


            document.querySelector(
                ".categorias"
            ).style.overflowX = "auto";


            document.querySelector(
                ".categorias"
            ).scrollTo({

                left: 500,

                behavior: "smooth"

            });

        }
    );


    /* =====================================================
       VER TODOS OS PRODUTOS
    ===================================================== */

    linkProdutos.addEventListener(
        "click",
        (evento) => {

            evento.preventDefault();


            inputBusca.value = "";


            produtos.forEach((produto) => {

                produto.style.display = "";

            });

        }
    );


    /* =====================================================
       MENU INFERIOR
    ===================================================== */

    botoesMenu.forEach((botao) => {

        botao.addEventListener("click", () => {

            botoesMenu.forEach((item) => {

                item.classList.remove(
                    "ativo"
                );

            });


            botao.classList.add("ativo");


            const nome =
                botao.querySelector(
                    "span"
                ).textContent;


            switch (nome) {

                case "Início":

                    window.scrollTo({

                        top: 0,

                        behavior: "smooth"

                    });

                    break;


                case "Categorias":

                    document.querySelector(
                        ".categorias-secao"
                    ).scrollIntoView({

                        behavior: "smooth"

                    });

                    break;


                case "Carrinho":

                    abrirCarrinho();

                    break;


                case "Favoritos":

                    mostrarFavoritos();

                    break;


                case "Perfil":

                    abrirPerfil();

                    break;

            }

        });

    });


    /* =====================================================
       ABRIR CARRINHO
    ===================================================== */

    function abrirCarrinho() {

        const quantidade =
            quantidadeTotalCarrinho();


        if (quantidade === 0) {

            alert(
                "🛒 Carrinho\n\n" +
                "Seu carrinho está vazio."
            );

            return;

        }


        alert(
            "🛒 Carrinho\n\n" +
            "Você possui " +
            quantidade +
            " item(ns) no carrinho."
        );

    }


    /* =====================================================
       FAVORITOS
    ===================================================== */

    function mostrarFavoritos() {

        let quantidade = 0;


        botoesFavorito.forEach((botao) => {

            const icone =
                botao.querySelector("i");


            if (
                icone.classList.contains(
                    "fa-solid"
                )
            ) {

                quantidade++;

            }

        });


        if (quantidade === 0) {

            alert(
                "❤️ Favoritos\n\n" +
                "Você ainda não adicionou nenhum produto aos favoritos."
            );

        } else {

            alert(
                "❤️ Favoritos\n\n" +
                "Você possui " +
                quantidade +
                " produto(s) favorito(s)."
            );

        }

    }


    /* =====================================================
       PERFIL
    ===================================================== */

    function abrirPerfil() {

        alert(
            "👤 Perfil\n\n" +
            "Área do cliente.\n\n" +
            "Aqui você poderá adicionar:\n" +
            "• Seus dados\n" +
            "• Endereço\n" +
            "• Pedidos\n" +
            "• Configurações"
        );

    }


    /* =====================================================
       NOTIFICAÇÕES
    ===================================================== */

    botaoNotificacao.addEventListener(
        "click",
        () => {

            const bolinha =
                botaoNotificacao.querySelector(
                    "span"
                );


            bolinha.style.display =
                "none";


            alert(
                "🔔 Notificações\n\n" +
                "Você não possui novas notificações."
            );

        }
    );


    /* =====================================================
       BANNER
    ===================================================== */

    botaoBanner.addEventListener(
        "click",
        () => {

            inputBusca.value =
                "Frutas";


            inputBusca.dispatchEvent(
                new Event("input")
            );

        }
    );


    /* =====================================================
       INDICADORES DO BANNER
    ===================================================== */

    indicadores.forEach(
        (indicador, index) => {

            indicador.addEventListener(
                "click",
                () => {

                    indicadores.forEach(
                        (item) => {

                            item.classList.remove(
                                "ativo"
                            );

                        }
                    );


                    indicador.classList.add(
                        "ativo"
                    );

                }
            );

        }
    );


    /* =====================================================
       ENTER NA BUSCA
    ===================================================== */

    inputBusca.addEventListener(
        "keydown",
        (evento) => {

            if (evento.key === "Enter") {

                inputBusca.blur();

            }

        }
    );

});
